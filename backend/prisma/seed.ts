
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

import { categorySeeds } from './seed/categories.js'
import { productSeeds } from './seed/products.js'

const prisma = new PrismaClient()

async function main(): Promise<void> {
  console.log('\n========================================')
  console.log('       ATTIREX DATABASE SEEDING')
  console.log('========================================\n')

  const result = await prisma.$transaction(
    async (tx) => {
      const categoryMap = new Map<string, string>()

      console.log('Seeding categories...\n')

      for (const category of categorySeeds) {
        const record = await tx.category.upsert({
          where: {
            slug: category.slug,
          },
          update: {
            name: category.name,
            description: category.description,
            image: category.image,
            isActive: category.isActive,
          },
          create: category,
        })

        categoryMap.set(category.slug, record.id)

        console.log(`  [OK] ${record.name}`)
      }

      console.log('\nSeeding products and variants...\n')

      for (const product of productSeeds) {
        const categoryId = categoryMap.get(product.categorySlug)

        if (!categoryId) {
          throw new Error(
            `Category not found: ${product.categorySlug}`,
          )
        }

        const productData = {
          sku: product.sku,
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          originalPrice: product.originalPrice ?? null,
          images: product.images,
          badge: product.badge ?? null,
          isFeatured: product.isFeatured,
          isNewArrival: product.isNewArrival,
          isActive: product.isActive,
          categoryId,
        }

        const productRecord = await tx.product.upsert({
          where: {
            sku: product.sku,
          },
          update: productData,
          create: productData,
        })

        for (const variant of product.variants) {
          await tx.productVariant.upsert({
            where: {
              sku: variant.sku,
            },
            update: {
              size: variant.size,
              color: variant.color,
              colorHex: variant.colorHex,
              isActive: variant.isActive,
            },
            create: {
              ...variant,
              productId: productRecord.id,
            },
          })
        }

        console.log(
          `  [OK] ${product.name} | ${product.variants.length} variants`,
        )
      }

      const categoryCount = await tx.category.count()
      const productCount = await tx.product.count()
      const variantCount = await tx.productVariant.count()

      const inventory = await tx.productVariant.aggregate({
        _sum: {
          stock: true,
        },
      })

      return {
        categoryCount,
        productCount,
        variantCount,
        totalStock: inventory._sum.stock ?? 0,
      }
    },
    {
      maxWait: 10000,
      timeout: 60000,
    },
  )

  console.log('\n========================================')
  console.log('       SEEDING COMPLETED')
  console.log('========================================')

  console.table({
    Categories: result.categoryCount,
    Products: result.productCount,
    Variants: result.variantCount,
    'Inventory Units': result.totalStock,
  })

  console.log('\nAttireX database seeded successfully.')
}

main()
  .catch((error: unknown) => {
    console.error('\nDatabase seeding failed:')
    console.error(error)

    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
