"""
Jewelry Store Products API
Serverless function for managing jewelry products
"""

import json
from typing import Dict, List, Any

# Sample jewelry products database
PRODUCTS = [
    {
        "id": 1,
        "name": "Diamond Solitaire Ring",
        "category": "Rings",
        "price": 2499,
        "image": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500",
        "description": "Elegant 1.5 carat diamond solitaire in 18k white gold",
        "metal": "18k White Gold",
        "gemstone": "Diamond",
        "carat": 1.5,
        "inStock": True
    },
    {
        "id": 2,
        "name": "Pearl Necklace",
        "category": "Necklaces",
        "price": 1299,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        "description": "Classic freshwater pearl strand with gold clasp",
        "metal": "14k Yellow Gold",
        "gemstone": "Freshwater Pearl",
        "length": "18 inches",
        "inStock": True
    },
    {
        "id": 3,
        "name": "Sapphire Earrings",
        "category": "Earrings",
        "price": 1899,
        "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
        "description": "Blue sapphire drop earrings with diamond accents",
        "metal": "Platinum",
        "gemstone": "Blue Sapphire",
        "carat": 2.0,
        "inStock": True
    },
    {
        "id": 4,
        "name": "Gold Tennis Bracelet",
        "category": "Bracelets",
        "price": 3299,
        "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        "description": "Diamond tennis bracelet in 18k yellow gold",
        "metal": "18k Yellow Gold",
        "gemstone": "Diamond",
        "carat": 3.0,
        "length": "7 inches",
        "inStock": True
    },
    {
        "id": 5,
        "name": "Emerald Pendant",
        "category": "Necklaces",
        "price": 2199,
        "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        "description": "Colombian emerald pendant with white gold chain",
        "metal": "18k White Gold",
        "gemstone": "Colombian Emerald",
        "carat": 1.8,
        "length": "16 inches",
        "inStock": True
    },
    {
        "id": 6,
        "name": "Ruby Band Ring",
        "category": "Rings",
        "price": 1799,
        "image": "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500",
        "description": "Five stone ruby eternity band in platinum",
        "metal": "Platinum",
        "gemstone": "Ruby",
        "carat": 2.5,
        "inStock": True
    }
]


def handler(event: Dict[str, Any], context: Any) -> Dict[str, Any]:
    """
    Lambda handler for jewelry products API

    Supported endpoints:
    - GET /products - Get all products
    - GET /products?category={category} - Filter by category
    - GET /products/{id} - Get specific product
    """

    # Parse request
    http_method = event.get('httpMethod', 'GET')
    path = event.get('path', '')
    query_params = event.get('queryStringParameters') or {}

    # CORS headers
    headers = {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    }

    try:
        if http_method == 'OPTIONS':
            return {
                'statusCode': 200,
                'headers': headers,
                'body': ''
            }

        if http_method == 'GET':
            # Get specific product by ID
            if path.startswith('/products/') and len(path.split('/')) > 2:
                product_id = int(path.split('/')[-1])
                product = next((p for p in PRODUCTS if p['id'] == product_id), None)

                if product:
                    return {
                        'statusCode': 200,
                        'headers': headers,
                        'body': json.dumps(product)
                    }
                else:
                    return {
                        'statusCode': 404,
                        'headers': headers,
                        'body': json.dumps({'error': 'Product not found'})
                    }

            # Get all products or filter by category
            category = query_params.get('category')

            if category and category != 'All':
                filtered_products = [p for p in PRODUCTS if p['category'] == category]
                return {
                    'statusCode': 200,
                    'headers': headers,
                    'body': json.dumps({
                        'products': filtered_products,
                        'count': len(filtered_products)
                    })
                }

            # Return all products
            return {
                'statusCode': 200,
                'headers': headers,
                'body': json.dumps({
                    'products': PRODUCTS,
                    'count': len(PRODUCTS)
                })
            }

        return {
            'statusCode': 405,
            'headers': headers,
            'body': json.dumps({'error': 'Method not allowed'})
        }

    except Exception as e:
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps({'error': str(e)})
        }


# For local testing
if __name__ == '__main__':
    # Test getting all products
    test_event = {
        'httpMethod': 'GET',
        'path': '/products',
        'queryStringParameters': None
    }

    result = handler(test_event, None)
    print(json.dumps(json.loads(result['body']), indent=2))
