// Integration test: run ONLY against an isolated test deployment/database.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'

const base = process.env.TEST_API_URL || 'http://localhost:5500/api/v1'
const origin = process.env.TEST_CLIENT_ORIGIN || 'http://localhost:5173'
if (process.env.ALLOW_TEST_ORDERS !== 'yes') throw new Error('Set ALLOW_TEST_ORDERS=yes only for an isolated test database')

function session() {
  const jar = new Map()
  return async function request(path, method = 'GET', data, expected = 200, originOverride = origin) {
    const res = await fetch(base + path, {
      method, headers: {
        Origin: originOverride,
        Cookie: [...jar].map(([k,v]) => k + '=' + v).join('; '),
        ...(data ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(data ? { body: JSON.stringify(data) } : {}),
    })
    for (const cookie of res.headers.getSetCookie()) {
      const [nameValue] = cookie.split(';')
      const idx = nameValue.indexOf('=')
      const name = nameValue.slice(0,idx)
      const value = nameValue.slice(idx+1)
      if (value) jar.set(name,value); else jar.delete(name)
    }
    const body = await res.json()
    assert.equal(res.status, expected, JSON.stringify(body))
    return body.data
  }
}
const a = session()
const b = session()
const password = 'TestPass!123'
const email = 'test-' + randomUUID() + '@example.com'
const email2 = 'test-' + randomUUID() + '@example.com'

await a('/orders','GET',undefined,401)
await a('/auth/register','POST',{ fullName:'Test Customer',email,password },403,'https://invalid.example')
await a('/auth/register','POST',{ fullName:'Test Customer',email,password },201)
await a('/auth/me')
const catalog = await a('/products?limit=100')
assert.ok(catalog.products.length > 0)
const product = catalog.products.find(p => p.variants.some(v=>v.stock > 0))
const variant = product.variants.find(v=>v.stock > 0)
const order = {
  items:[{productId:product.sku,color:variant.color,size:variant.size,quantity:1}],
  shippingAddress:{email,phone:'9999999999',firstName:'Test',lastName:'Customer',address:'Demo address only',landmark:'',city:'Kanpur',state:'Uttar Pradesh',pinCode:'208001',country:'India'},
  deliveryMethod:'standard',paymentMethod:'cod',couponCode:'ATTIREX10',requestId:randomUUID(),
}
const result = await a('/orders','POST',order,201)
assert.equal(result.subtotal, product.price)
assert.equal(result.discount, Math.round(product.price*.1))
assert.equal(result.total, result.subtotal - result.discount + (result.subtotal > 1499 ? 0 : 99))
const retry = await a('/orders','POST',order)
assert.equal(retry.id,result.id)
const history = await a('/orders')
assert.equal(history.length,1)
const after = await a('/products/'+product.slug)
assert.equal(after.variants.find(v=>v.id===variant.id).stock,variant.stock-1)
await a('/orders','POST',{...order,requestId:randomUUID(),items:[{...order.items[0],quantity:100}]},409)
await a('/orders','POST',{...order,requestId:randomUUID(),paymentMethod:'online'},400)
await b('/auth/register','POST',{fullName:'Second Test',email:email2,password},201)
assert.equal((await b('/orders')).length,0)
await b('/orders','POST',order,409)
await a('/auth/refresh','POST')
await a('/auth/logout','POST')
await a('/orders','GET',undefined,401)
await a('/auth/login','POST',{email,password})
assert.equal((await a('/orders'))[0].id,result.id)
console.log('PASS: catalogue, auth, CSRF, secure checkout, pricing, stock, idempotency, order ownership, logout and persistent history')
