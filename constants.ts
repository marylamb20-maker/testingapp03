import type { ProductCategory, SpecialClient } from './types';

// This data is now the initial or fallback data if nothing is in local storage.
export const INITIAL_PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    name: 'Wireless',
    subcategoriesTitle: 'Tipos de Areas',
    subcategories: [
      {
        name: 'Normal',
        subcategoriesTitle: 'Area de Instalacion',
        subcategories: [
          {
            name: 'Normal',
            subcategoriesTitle: 'Alimentacion de Gateway',
            subcategories: [
              {
                name: '220VC',
                subcategories: [],
                products: [],
              },
              {
                name: '24VDC',
                subcategoriesTitle: 'Conexion a Internet',
                subcategories: [
                  {
                    name: 'LTA 4G SIM',
                    subcategories: [],
                    products: [],
                  },
                  {
                    name: 'WIFI',
                    productsTitle: 'Gateway',
                    products: [
                      {
                        id: 101,
                        name: 'CMWA6600',
                        price: 1000,
                        description: 'Modulo de conectividad WIFI estandar.',
                        category: 'Wireless Modules',
                        followUpQuestions: [
                          {
                            id: 'distancia_getway',
                            title: 'Distancia de Gateway',
                            type: 'number',
                            min: 1,
                            max: 99,
                            unit: 'm',
                          },
                        ],
                      },
                      {
                        id: 102,
                        name: 'CMWA 6600-EX',
                        price: 1500,
                        description: 'Modulo de conectividad de rango extendido.',
                        category: 'Wireless Modules',
                      },
                    ],
                    subcategories: [],
                  },
                  {
                    name: 'Red Ethernet',
                    subcategories: [],
                    products: [],
                  },
                ],
                products: [],
              },
              {
                name: 'PoE',
                subcategories: [],
                products: [],
              },
            ],
            products: [],
          },
        ],
        products: [],
      },
      {
        name: 'Classified',
        subcategoriesTitle: 'Alimentacion de Gateway',
        subcategories: [
          {
            name: '24VDC',
            subcategories: [],
            products: [],
          },
          {
            name: 'PoE',
            subcategories: [],
            products: [],
          },
        ],
        products: [],
      },
    ],
    products: [],
  },
  {
    name: 'Wired',
    subcategories: [],
    products: [],
  },
  {
    name: 'Accesorios',
    subcategories: [],
    products: [
        {
            id: 902,
            name: 'CMWA 6100',
            price: 50,
            description: 'Sensor inalambrico para monitoreo.',
            category: 'Accesorios',
        }
    ]
  }
];

// This data is now the initial or fallback data if nothing is in local storage.
export const INITIAL_SPECIAL_CLIENTS: SpecialClient[] = [
  { name: 'Alpha Corp', discount: '15%', notes: 'Long-term partner, priority support.' },
  { name: 'Beta Industries', discount: '10%', notes: 'Bulk purchaser, standard terms.' },
  { name: 'Gamma Solutions', discount: '12%', notes: 'Discount applied on service contracts.' },
  { name: 'Delta Enterprises', discount: '5%', notes: 'Newer client, volume-based discount.' },
];