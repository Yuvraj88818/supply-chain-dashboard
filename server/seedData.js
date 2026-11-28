const prisma = require('./db');
const bcrypt = require('bcryptjs');

async function seedEntities() {
  // Suppliers (6 total: 5 Active, 1 Inactive)
  const s1 = await prisma.supplier.create({
    data: {
      name: 'Marcus Vance',
      company: 'Apex Semiconductor Corp',
      email: 'orders@apexsemi.com',
      phone: '+1-408-555-0142',
      address: '2400 Silicon Way, San Jose, CA',
      country: 'USA',
      rating: 4.9,
      status: 'Active',
      products: 'Microchips, GPU Modules, SSD Controllers',
    },
  });

  const s2 = await prisma.supplier.create({
    data: {
      name: 'Elena Rostova',
      company: 'Rheinland Precision GmbH',
      email: 'logistics@rheinland-prec.de',
      phone: '+49-30-555-0198',
      address: 'Industriestrasse 48, Munich',
      country: 'Germany',
      rating: 4.7,
      status: 'Active',
      products: 'Server Racks, Industrial Cooling Units',
    },
  });

  const s3 = await prisma.supplier.create({
    data: {
      name: 'Kenji Takahashi',
      company: 'Nippon Robotics & Optics',
      email: 'supply@nipponoptics.jp',
      phone: '+81-3-5555-0173',
      address: '3-14 Minato-ku, Tokyo',
      country: 'Japan',
      rating: 4.8,
      status: 'Active',
      products: 'Optical Sensors, Servo Actuators',
    },
  });

  const s4 = await prisma.supplier.create({
    data: {
      name: 'Priya Nair',
      company: 'Deccan Fiber & Packaging',
      email: 'dispatch@deccanpack.in',
      phone: '+91-80-5555-0129',
      address: 'Electronic City Phase 2, Bengaluru',
      country: 'India',
      rating: 4.6,
      status: 'Active',
      products: 'Anti-Static Crates, Smart RFID Labels',
    },
  });

  const s5 = await prisma.supplier.create({
    data: {
      name: 'Lucas Meyer',
      company: 'Nordic Freight Systems',
      email: 'ops@nordicfreight.nl',
      phone: '+31-10-555-0184',
      address: 'Maasvlakte Plaza 9, Rotterdam',
      country: 'Netherlands',
      rating: 4.4,
      status: 'Active',
      products: 'Cold-Chain Containers, IoT Trackers',
    },
  });

  const s6 = await prisma.supplier.create({
    data: {
      name: 'Carlos Mendoza',
      company: 'Andes Raw Materials SA',
      email: 'sales@andesmaterials.cl',
      phone: '+56-2-5555-0160',
      address: 'Av. Providencia 1208, Santiago',
      country: 'Chile',
      rating: 3.9,
      status: 'Inactive',
      products: 'Copper Wiring, Aluminum Enclosures',
    },
  });

  // Warehouses (4 global hubs with varied utilization levels)
  const w1 = await prisma.warehouse.create({
    data: {
      name: 'Newark East Coast Hub',
      location: 'New Jersey, USA',
      capacity: 120000,
      usedCapacity: 91200,
      managerName: 'David Miller',
      contactNumber: '+1-973-555-0110',
    },
  });

  const w2 = await prisma.warehouse.create({
    data: {
      name: 'Rotterdam Europort Terminal',
      location: 'Rotterdam, Netherlands',
      capacity: 95000,
      usedCapacity: 85500,
      managerName: 'Sophie Van Dijk',
      contactNumber: '+31-10-555-0145',
    },
  });

  const w3 = await prisma.warehouse.create({
    data: {
      name: 'Singapore APAC Fulfillment',
      location: 'Jurong Port, Singapore',
      capacity: 110000,
      usedCapacity: 52800,
      managerName: 'Wei Lin Tan',
      contactNumber: '+65-6555-0192',
    },
  });

  const w4 = await prisma.warehouse.create({
    data: {
      name: 'Mumbai West Distribution',
      location: 'Navi Mumbai, India',
      capacity: 75000,
      usedCapacity: 46500,
      managerName: 'Rohan Deshmukh',
      contactNumber: '+91-22-5555-0188',
    },
  });

  // Inventory (10 items including 2 low-stock items for showcase)
  await prisma.inventory.createMany({
    data: [
      {
        productName: 'Enterprise Server Blade X9',
        sku: 'SRV-X9-001',
        category: 'Server Hardware',
        quantity: 140,
        minStock: 25,
        unitPrice: 3299.00,
        warehouseId: w1.id,
        supplierId: s2.id,
      },
      {
        productName: 'NVMe Gen5 SSD 4TB',
        sku: 'STR-NV5-042',
        category: 'Storage',
        quantity: 640,
        minStock: 100,
        unitPrice: 429.99,
        warehouseId: w1.id,
        supplierId: s1.id,
      },
      {
        productName: 'Core Router 100G Switch',
        sku: 'NET-100G-09',
        category: 'Networking',
        quantity: 12,
        minStock: 20,
        unitPrice: 1850.00,
        warehouseId: w2.id,
        supplierId: s1.id,
      },
      {
        productName: 'Industrial Optical LiDAR Sensor',
        sku: 'OPT-LDR-310',
        category: 'Sensors',
        quantity: 215,
        minStock: 40,
        unitPrice: 680.50,
        warehouseId: w3.id,
        supplierId: s3.id,
      },
      {
        productName: 'Precision Servo Actuator MK4',
        sku: 'ACT-SRV-404',
        category: 'Robotics',
        quantity: 95,
        minStock: 30,
        unitPrice: 540.00,
        warehouseId: w3.id,
        supplierId: s3.id,
      },
      {
        productName: 'Liquid Cooling Manifold 42U',
        sku: 'CLG-MNF-420',
        category: 'Cooling',
        quantity: 8,
        minStock: 15,
        unitPrice: 1120.00,
        warehouseId: w2.id,
        supplierId: s2.id,
      },
      {
        productName: 'Smart RFID Pallet Tag (100-Pack)',
        sku: 'PKG-RFID-100',
        category: 'Packaging',
        quantity: 1200,
        minStock: 200,
        unitPrice: 89.00,
        warehouseId: w4.id,
        supplierId: s4.id,
      },
      {
        productName: 'Anti-Static ESD Crate XL',
        sku: 'PKG-ESD-880',
        category: 'Packaging',
        quantity: 430,
        minStock: 80,
        unitPrice: 64.50,
        warehouseId: w4.id,
        supplierId: s4.id,
      },
      {
        productName: 'IoT Telemetry GPS Beacon',
        sku: 'IOT-GPS-512',
        category: 'Tracking',
        quantity: 310,
        minStock: 50,
        unitPrice: 145.00,
        warehouseId: w2.id,
        supplierId: s5.id,
      },
      {
        productName: 'AI Inference Accelerator Card',
        sku: 'GPU-INF-900',
        category: 'Compute',
        quantity: 54,
        minStock: 15,
        unitPrice: 4499.00,
        warehouseId: w1.id,
        supplierId: s1.id,
      },
    ],
  });

  // Shipments (12 shipments across Jan-Jun & statuses)
  const shipments = [
    {
      trackingId: 'TRK-88401',
      destination: 'Austin Data Center, TX, USA',
      shipmentDate: new Date('2026-01-10'),
      expectedDelivery: new Date('2026-01-16'),
      actualDelivery: new Date('2026-01-15'),
      status: 'Delivered',
      priority: 'High',
      shippingCost: 1450.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-88402',
      destination: 'Frankfurt Cloud Campus, Germany',
      shipmentDate: new Date('2026-02-04'),
      expectedDelivery: new Date('2026-02-11'),
      actualDelivery: new Date('2026-02-11'),
      status: 'Delivered',
      priority: 'Express',
      shippingCost: 2100.00,
      warehouseId: w2.id,
      supplierId: s2.id,
    },
    {
      trackingId: 'TRK-88403',
      destination: 'Osaka Automation Plant, Japan',
      shipmentDate: new Date('2026-02-18'),
      expectedDelivery: new Date('2026-02-25'),
      actualDelivery: new Date('2026-02-24'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 1780.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-88404',
      destination: 'London Docklands Hub, UK',
      shipmentDate: new Date('2026-03-05'),
      expectedDelivery: new Date('2026-03-12'),
      actualDelivery: new Date('2026-03-11'),
      status: 'Delivered',
      priority: 'Express',
      shippingCost: 1920.00,
      warehouseId: w2.id,
      supplierId: s5.id,
    },
    {
      trackingId: 'TRK-88405',
      destination: 'Hyderabad Tech Park, India',
      shipmentDate: new Date('2026-03-19'),
      expectedDelivery: new Date('2026-03-24'),
      actualDelivery: new Date('2026-03-23'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 620.00,
      warehouseId: w4.id,
      supplierId: s4.id,
    },
    {
      trackingId: 'TRK-88406',
      destination: 'Seattle Fulfillment Center, WA, USA',
      shipmentDate: new Date('2026-04-08'),
      expectedDelivery: new Date('2026-04-14'),
      actualDelivery: new Date('2026-04-14'),
      status: 'Delivered',
      priority: 'High',
      shippingCost: 1580.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-88407',
      destination: 'Sydney Logistics Park, Australia',
      shipmentDate: new Date('2026-04-20'),
      expectedDelivery: new Date('2026-04-28'),
      actualDelivery: null,
      status: 'Delayed',
      priority: 'High',
      shippingCost: 3150.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-88408',
      destination: 'Paris Nord Terminal, France',
      shipmentDate: new Date('2026-05-06'),
      expectedDelivery: new Date('2026-05-11'),
      actualDelivery: new Date('2026-05-10'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 980.00,
      warehouseId: w2.id,
      supplierId: s2.id,
    },
    {
      trackingId: 'TRK-88409',
      destination: 'Toronto Regional Depot, Canada',
      shipmentDate: new Date('2026-05-18'),
      expectedDelivery: new Date('2026-05-23'),
      actualDelivery: null,
      status: 'In Transit',
      priority: 'Express',
      shippingCost: 1120.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-88410',
      destination: 'Seoul Semiconductor Fab, South Korea',
      shipmentDate: new Date('2026-06-02'),
      expectedDelivery: new Date('2026-06-09'),
      actualDelivery: new Date('2026-06-08'),
      status: 'Delivered',
      priority: 'Overnight',
      shippingCost: 2650.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-88411',
      destination: 'Dubai Jebel Ali Port, UAE',
      shipmentDate: new Date('2026-06-14'),
      expectedDelivery: new Date('2026-06-21'),
      actualDelivery: null,
      status: 'Delayed',
      priority: 'High',
      shippingCost: 2240.00,
      warehouseId: w4.id,
      supplierId: s4.id,
    },
    {
      trackingId: 'TRK-88412',
      destination: 'Chicago Midwest Hub, IL, USA',
      shipmentDate: new Date('2026-06-22'),
      expectedDelivery: new Date('2026-06-27'),
      actualDelivery: null,
      status: 'Pending',
      priority: 'Standard',
      shippingCost: 890.00,
      warehouseId: w1.id,
      supplierId: s5.id,
    },
  ];

  for (const shipment of shipments) {
    await prisma.shipment.create({ data: shipment });
  }
}

async function ensureAdminUser() {
  const existingAdmin = await prisma.user.findUnique({
    where: { email: 'admin@logistics.com' },
  });
  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('admin123', salt);
    await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@logistics.com',
        password: hash,
        role: 'ADMIN',
      },
    });
  }
}

/**
 * Seeds showcase data only when the database has no suppliers and no warehouses,
 * so Render's ephemeral SQLite storage automatically boots with demo data.
 */
async function ensureDemoData() {
  await ensureAdminUser();

  const [supplierCount, warehouseCount] = await Promise.all([
    prisma.supplier.count(),
    prisma.warehouse.count(),
  ]);

  if (supplierCount === 0 && warehouseCount === 0) {
    console.log('Database empty — seeding showcase demo data...');
    await seedEntities();
    console.log('Showcase demo data seeded successfully!');
  }
}

/**
 * Clears operational tables (preserving custom user accounts) and inserts fresh demo data.
 */
async function resetAndSeedDemoData() {
  await prisma.shipment.deleteMany();
  await prisma.inventory.deleteMany();
  await prisma.warehouse.deleteMany();
  await prisma.supplier.deleteMany();

  await ensureAdminUser();
  await seedEntities();
}

module.exports = { ensureDemoData, resetAndSeedDemoData };
