
$base = "http://localhost:5000/api/v1"

$script:passed = 0
$script:failed = 0

function Test-Api {
    param(
        [string]$Name,
        [string]$Endpoint,
        [int]$ExpectedStatus = 200,
        [scriptblock]$Validate = { param($r) $true }
    )

    try {
        $response = Invoke-RestMethod `
            -Uri "$base$Endpoint" `
            -Method Get `
            -ErrorAction Stop

        if (
            $ExpectedStatus -eq 200 -and
            $response.success -eq $true -and
            $response.statusCode -eq 200 -and
            (& $Validate $response)
        ) {
            Write-Host "PASS: $Name" -ForegroundColor Green
            $script:passed++
        }
        else {
            Write-Host "FAIL: $Name - Unexpected response" `
                -ForegroundColor Red
            $script:failed++
        }
    }
    catch {
        $status = 0

        if ($_.Exception.Response) {
            $status = [int]$_.Exception.Response.StatusCode
        }

        if ($ExpectedStatus -ne 200 -and $status -eq $ExpectedStatus) {
            Write-Host "PASS: $Name ($status)" `
                -ForegroundColor Green
            $script:passed++
        }
        else {
            Write-Host "FAIL: $Name - $($_.Exception.Message)" `
                -ForegroundColor Red
            $script:failed++
        }
    }
}

Write-Host "`n========================================"
Write-Host "    ATTIREX CATALOGUE API TEST SUITE"
Write-Host "========================================"

# SECTION 1: Database and categories

Write-Host "`n[1] DATABASE AND CATEGORIES" -ForegroundColor Cyan

Test-Api "Database connectivity" "/health" 200 {
    param($r)
    $r.data.database.status -eq "connected"
}

Test-Api "Four categories available" "/categories" 200 {
    param($r)
    $r.data.total -eq 4 -and
    @($r.data.categories).Count -eq 4
}

Test-Api "Shirts category contains three products" "/categories/shirts" 200 {
    param($r)
    $r.data.slug -eq "shirts" -and
    $r.data.productCount -eq 3
}

Test-Api "Unknown category" "/categories/unknown-category" 404

# SECTION 2: Product catalogue

Write-Host "`n[2] PRODUCT CATALOGUE" -ForegroundColor Cyan

Test-Api "Twelve products available" "/products" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 12 -and
    @($r.data.products).Count -eq 12
}

Test-Api "Four featured products" "/products/featured" 200 {
    param($r)
    $r.data.total -eq 4 -and
    @($r.data.products | Where-Object {
        -not $_.isFeatured
    }).Count -eq 0
}

Test-Api "Six new arrivals" "/products/new-arrivals" 200 {
    param($r)
    $r.data.total -eq 6 -and
    @($r.data.products | Where-Object {
        -not $_.isNewArrival
    }).Count -eq 0
}

Test-Api "Product details and pricing" "/products/classic-linen-shirt" 200 {
    param($r)
    $r.data.sku -eq "AX001" -and
    $r.data.price -eq 1499 -and
    $r.data.originalPrice -eq 1999 -and
    $r.data.discountPercentage -eq 25
}

Test-Api "Related products" "/products/classic-linen-shirt/related" 200 {
    param($r)
    $r.data.total -eq 2 -and
    @($r.data.products | Where-Object {
        $_.category.slug -ne "shirts" -or
        $_.slug -eq "classic-linen-shirt"
    }).Count -eq 0
}

Test-Api "Unknown product" "/products/unknown-product" 404

# SECTION 3: Inventory

Write-Host "`n[3] INVENTORY AND VARIANTS" -ForegroundColor Cyan

Test-Api "Total catalogue inventory" "/products?limit=100" 200 {
    param($r)
    $stock = ($r.data.products |
        Measure-Object -Property stock -Sum).Sum

    $stock -eq 380
}

Test-Api "Total product variants" "/products?limit=100" 200 {
    param($r)
    $count = 0

    foreach ($product in $r.data.products) {
        $count += @($product.variants).Count
    }

    $count -eq 118
}

Test-Api "Classic Linen Shirt inventory" "/products/classic-linen-shirt" 200 {
    param($r)
    $r.data.stock -eq 35 -and
    @($r.data.variants).Count -eq 15 -and
    @($r.data.colors).Count -eq 3 -and
    @($r.data.sizes).Count -eq 5
}

Test-Api "Variant stock aggregation" "/products?limit=100" 200 {
    param($r)

    foreach ($product in $r.data.products) {
        $stock = ($product.variants |
            Measure-Object -Property stock -Sum).Sum

        if ($stock -ne $product.stock) {
            return $false
        }
    }

    return $true
}

# SECTION 4: Search and filtering

Write-Host "`n[4] SEARCH AND FILTERING" -ForegroundColor Cyan

Test-Api "Case-insensitive search" "/products?search=CLASSIC%20LINEN" 200 {
    param($r)
    @($r.data.products | Where-Object {
        $_.slug -eq "classic-linen-shirt"
    }).Count -eq 1
}

Test-Api "SKU search" "/products?search=AX001" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 1 -and
    $r.data.products[0].sku -eq "AX001"
}

Test-Api "Single category filter" "/products?categories=shirts" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 3
}

Test-Api "Multiple category filter" "/products?categories=shirts,t-shirts" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 6
}

Test-Api "Price range filter" "/products?minPrice=1000&maxPrice=2000" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 6 -and
    @($r.data.products | Where-Object {
        $_.price -lt 1000 -or $_.price -gt 2000
    }).Count -eq 0
}

Test-Api "Combined category, size, colour and stock" "/products?categories=shirts&sizes=M&colors=Black&inStockOnly=true" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 1 -and
    $r.data.products[0].slug -eq "classic-linen-shirt" -and
    @($r.data.products[0].variants | Where-Object {
        $_.size -eq "M" -and
        $_.color -eq "Black" -and
        $_.stock -gt 0
    }).Count -gt 0
}

Test-Api "Featured filter" "/products?featured=true" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 4
}

Test-Api "Featured false filter" "/products?featured=false" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 8
}

Test-Api "New arrival filter" "/products?newArrival=true" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 6
}

Test-Api "No matching products" "/products?search=zzzznonexistent" 200 {
    param($r)
    $r.data.pagination.totalItems -eq 0 -and
    @($r.data.products).Count -eq 0
}

# SECTION 5: Sorting

Write-Host "`n[5] SORTING" -ForegroundColor Cyan

Test-Api "Price low to high" "/products?sort=price-low" 200 {
    param($r)
    $items = @($r.data.products)

    for ($i = 1; $i -lt $items.Count; $i++) {
        if ($items[$i].price -lt $items[$i-1].price) {
            return $false
        }
    }

    $items.Count -eq 12 -and
    $items[0].price -eq 699
}

Test-Api "Price high to low" "/products?sort=price-high" 200 {
    param($r)
    $items = @($r.data.products)

    for ($i = 1; $i -lt $items.Count; $i++) {
        if ($items[$i].price -gt $items[$i-1].price) {
            return $false
        }
    }

    $items.Count -eq 12 -and
    $items[0].price -eq 3999
}

Test-Api "Name alphabetical sorting" "/products?sort=name-az" 200 {
    param($r)
    $items = @($r.data.products)

    for ($i = 1; $i -lt $items.Count; $i++) {
        if ($items[$i].name -lt $items[$i-1].name) {
            return $false
        }
    }

    $items.Count -eq 12 -and
    $items[0].name -eq "Classic Linen Shirt"
}

Test-Api "Name reverse alphabetical sorting" "/products?sort=name-za" 200 {
    param($r)
    $items = @($r.data.products)

    for ($i = 1; $i -lt $items.Count; $i++) {
        if ($items[$i].name -gt $items[$i-1].name) {
            return $false
        }
    }

    $items.Count -eq 12 -and
    $items[0].name -eq "Urban Bomber Jacket"
}

Test-Api "Featured products first" "/products?sort=featured" 200 {
    param($r)
    @($r.data.products).Count -eq 12 -and
    @($r.data.products[0..3] | Where-Object {
        $_.isFeatured
    }).Count -eq 4
}

# SECTION 6: Pagination

Write-Host "`n[6] PAGINATION" -ForegroundColor Cyan

Test-Api "First page" "/products?page=1&limit=4" 200 {
    param($r)
    @($r.data.products).Count -eq 4 -and
    $r.data.pagination.totalPages -eq 3 -and
    $r.data.pagination.hasNextPage -eq $true -and
    $r.data.pagination.hasPreviousPage -eq $false
}

Test-Api "Second page" "/products?page=2&limit=4&sort=price-low" 200 {
    param($r)
    @($r.data.products).Count -eq 4 -and
    $r.data.pagination.page -eq 2 -and
    $r.data.pagination.nextPage -eq 3 -and
    $r.data.pagination.previousPage -eq 1 -and
    $r.data.products[0].price -eq 1499
}

Test-Api "Last page" "/products?page=3&limit=4" 200 {
    param($r)
    @($r.data.products).Count -eq 4 -and
    $r.data.pagination.hasNextPage -eq $false -and
    $r.data.pagination.hasPreviousPage -eq $true
}

Test-Api "Page beyond catalogue" "/products?page=100&limit=4" 200 {
    param($r)
    @($r.data.products).Count -eq 0 -and
    $r.data.pagination.totalItems -eq 12
}

Test-Api "Featured collection limit" "/products/featured?limit=2" 200 {
    param($r)
    @($r.data.products).Count -eq 2
}

# SECTION 7: Invalid requests

Write-Host "`n[7] VALIDATION AND ERROR HANDLING" -ForegroundColor Cyan

Test-Api "Zero page number" "/products?page=0" 400

Test-Api "Negative page number" "/products?page=-1" 400

Test-Api "Non-numeric page" "/products?page=abc" 400

Test-Api "Zero pagination limit" "/products?limit=0" 400

Test-Api "Excessive pagination limit" "/products?limit=101" 400

Test-Api "Invalid price range" "/products?minPrice=3000&maxPrice=500" 400

Test-Api "Negative price" "/products?minPrice=-100" 400

Test-Api "Invalid sorting option" "/products?sort=invalid" 400

Test-Api "Invalid boolean value" "/products?inStockOnly=yes" 400

Test-Api "Unknown query parameter" "/products?unknown=value" 400

Test-Api "Invalid product slug" "/products/invalid_slug" 400

Test-Api "Excessive featured limit" "/products/featured?limit=25" 400

Test-Api "Excessive related products limit" "/products/classic-linen-shirt/related?limit=13" 400

Test-Api "Duplicate page parameter" "/products?page=1&page=2" 400

# FINAL RESULTS

$total = $script:passed + $script:failed

Write-Host "`n========================================"
Write-Host "          FINAL TEST RESULTS"
Write-Host "========================================"

Write-Host "Total tests : $total"
Write-Host "Passed      : $script:passed" -ForegroundColor Green
Write-Host "Failed      : $script:failed" -ForegroundColor Red

if ($script:failed -eq 0) {
    Write-Host "`nALL TESTS PASSED" -ForegroundColor Green
    exit 0
}
else {
    Write-Host "`nSOME TESTS FAILED" -ForegroundColor Red
    exit 1
}
