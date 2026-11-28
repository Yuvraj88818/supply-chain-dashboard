const prisma = require('./db');
const bcrypt = require('bcryptjs');

async function seedEntities() {
  // Suppliers (6 Indian suppliers: 5 Active, 1 Inactive)
  const s1 = await prisma.supplier.create({
    data: {
      name: 'Rajesh Sharma',
      company: 'Bharat Precision Components Pvt. Ltd.',
      email: 'rajesh@bharatprecision.in',
      phone: '+91-80-4123-7890',
      address: 'Electronic City Phase 1, Bengaluru, Karnataka',
      country: 'India',
      rating: 4.9,
      status: 'Active',
      products: 'Microcontrollers, PCB Assemblies, Power Modules',
    },
  });

  const s2 = await prisma.supplier.create({
    data: {
      name: 'Ananya Iyer',
      company: 'Kaveri Industrial Automation',
      email: 'supply@kaveri-auto.in',
      phone: '+91-44-2815-6420',
      address: 'Guindy Industrial Estate, Chennai, Tamil Nadu',
      country: 'India',
      rating: 4.7,
      status: 'Active',
      products: 'Server Racks, Industrial Cooling Units',
    },
  });

  const s3 = await prisma.supplier.create({
    data: {
      name: 'Vikram Malhotra',
      company: 'Surya Smart Sensors & Optics',
      email: 'ops@suryasensors.in',
      phone: '+91-20-6642-3190',
      address: 'Hinjewadi IT Park Phase 2, Pune, Maharashtra',
      country: 'India',
      rating: 4.8,
      status: 'Active',
      products: 'Optical Sensors, Barcode Scanners, IoT Gateways',
    },
  });

  const s4 = await prisma.supplier.create({
    data: {
      name: 'Priya Nair',
      company: 'Deccan Eco Packaging Solutions',
      email: 'dispatch@deccanpack.in',
      phone: '+91-40-2311-5540',
      address: 'HITEC City Logistics Zone, Hyderabad, Telangana',
      country: 'India',
      rating: 4.6,
      status: 'Active',
      products: 'Anti-Static Crates, Smart RFID Labels',
    },
  });

  const s5 = await prisma.supplier.create({
    data: {
      name: 'Arjun Patel',
      company: 'Gujarat Cold-Chain & Freight',
      email: 'freight@gujaratchain.in',
      phone: '+91-79-4008-2210',
      address: 'Sanand Industrial Corridor, Ahmedabad, Gujarat',
      country: 'India',
      rating: 4.5,
      status: 'Active',
      products: 'Cold-Storage Containers, GPS Fleet Trackers',
    },
  });

  const s6 = await prisma.supplier.create({
    data: {
      name: 'Suresh Verma',
      company: 'Kalinga Metals & Alloys',
      email: 'sales@kalingametals.in',
      phone: '+91-674-254-8890',
      address: 'Mancheswar Industrial Estate, Bhubaneswar, Odisha',
      country: 'India',
      rating: 3.9,
      status: 'Inactive',
      products: 'Copper Wiring, Aluminum Enclosures',
    },
  });

  // Warehouses (4 Indian logistics hubs with varied utilization levels)
  const w1 = await prisma.warehouse.create({
    data: {
      name: 'Bhiwandi West Mega Hub',
      location: 'Mumbai, Maharashtra',
      capacity: 120000,
      usedCapacity: 91200,
      managerName: 'Rohan Deshmukh',
      contactNumber: '+91-22-4982-1104',
    },
  });

  const w2 = await prisma.warehouse.create({
    data: {
      name: 'Gurugram NCR Fulfillment Center',
      location: 'Gurugram, Haryana',
      capacity: 95000,
      usedCapacity: 85500,
      managerName: 'Neha Kapoor',
      contactNumber: '+91-124-410-8832',
    },
  });

  const w3 = await prisma.warehouse.create({
    data: {
      name: 'Sriperumbudur South Gateway',
      location: 'Chennai, Tamil Nadu',
      capacity: 110000,
      usedCapacity: 52800,
      managerName: 'Karthik Subramanian',
      contactNumber: '+91-44-4719-5520',
    },
  });

  const w4 = await prisma.warehouse.create({
    data: {
      name: 'Dankuni East Distribution Hub',
      location: 'Kolkata, West Bengal',
      capacity: 75000,
      usedCapacity: 46500,
      managerName: 'Sourav Chatterjee',
      contactNumber: '+91-33-2659-4418',
    },
  });

  // Inventory (10 Indian supply chain items including 2 low-stock items)
  await prisma.inventory.createMany({
    data: [
      {
        productName: 'Tata EV Battery Management Unit',
        sku: 'IND-EVB-101',
        category: 'EV Electronics',
        quantity: 140,
        minStock: 25,
        unitPrice: 18500.00,
        warehouseId: w1.id,
        supplierId: s1.id,
      },
      {
        productName: 'JioTag Smart Logistics GPS Tracker',
        sku: 'IND-IOT-204',
        category: 'Tracking',
        quantity: 640,
        minStock: 100,
        unitPrice: 1499.00,
        warehouseId: w1.id,
        supplierId: s5.id,
      },
      {
        productName: 'Tejas 100G Optical Fiber Switch',
        sku: 'IND-NET-309',
        category: 'Networking',
        quantity: 12,
        minStock: 20,
        unitPrice: 42500.00,
        warehouseId: w2.id,
        supplierId: s1.id,
      },
      {
        productName: 'BEL Thermal LiDAR Inspection Sensor',
        sku: 'IND-SNS-412',
        category: 'Sensors',
        quantity: 215,
        minStock: 40,
        unitPrice: 8450.00,
        warehouseId: w3.id,
        supplierId: s3.id,
      },
      {
        productName: 'Kirloskar Industrial Cooling Manifold',
        sku: 'IND-CLG-508',
        category: 'Cooling',
        quantity: 8,
        minStock: 15,
        unitPrice: 28900.00,
        warehouseId: w2.id,
        supplierId: s2.id,
      },
      {
        productName: 'Crompton Heavy-Duty Servo Actuator',
        sku: 'IND-ROB-615',
        category: 'Automation',
        quantity: 95,
        minStock: 30,
        unitPrice: 6200.00,
        warehouseId: w3.id,
        supplierId: s3.id,
      },
      {
        productName: 'UHF Smart RFID Pallet Labels (100-Pack)',
        sku: 'IND-PKG-701',
        category: 'Packaging',
        quantity: 1200,
        minStock: 200,
        unitPrice: 950.00,
        warehouseId: w4.id,
        supplierId: s4.id,
      },
      {
        productName: 'Nilkamal Anti-Static ESD Storage Crate',
        sku: 'IND-PKG-744',
        category: 'Packaging',
        quantity: 430,
        minStock: 80,
        unitPrice: 1250.00,
        warehouseId: w4.id,
        supplierId: s4.id,
      },
      {
        productName: 'Havells 42U Data Center Power Rack',
        sku: 'IND-PWR-820',
        category: 'Server Hardware',
        quantity: 68,
        minStock: 15,
        unitPrice: 24500.00,
        warehouseId: w1.id,
        supplierId: s2.id,
      },
      {
        productName: 'Bharat Cold-Chain Vaccine Carrier Box',
        sku: 'IND-CLD-905',
        category: 'Cold Chain',
        quantity: 310,
        minStock: 50,
        unitPrice: 4800.00,
        warehouseId: w2.id,
        supplierId: s5.id,
      },
    ],
  });

  // Shipments (12 Indian corridor shipments across Jan-Jun & statuses)
  const shipments = [
    {
      trackingId: 'TRK-IN-88401',
      destination: 'Whitefield Tech Park, Bengaluru, Karnataka',
      shipmentDate: new Date('2026-01-10'),
      expectedDelivery: new Date('2026-01-16'),
      actualDelivery: new Date('2026-01-15'),
      status: 'Delivered',
      priority: 'High',
      shippingCost: 14500.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-IN-88402',
      destination: 'Noida Sector 62 Hub, Uttar Pradesh',
      shipmentDate: new Date('2026-02-04'),
      expectedDelivery: new Date('2026-02-11'),
      actualDelivery: new Date('2026-02-11'),
      status: 'Delivered',
      priority: 'Express',
      shippingCost: 9200.00,
      warehouseId: w2.id,
      supplierId: s2.id,
    },
    {
      trackingId: 'TRK-IN-88403',
      destination: 'HITEC City Logistics Park, Hyderabad, Telangana',
      shipmentDate: new Date('2026-02-18'),
      expectedDelivery: new Date('2026-02-25'),
      actualDelivery: new Date('2026-02-24'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 11800.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-IN-88404',
      destination: 'Chakan Auto Corridor, Pune, Maharashtra',
      shipmentDate: new Date('2026-03-05'),
      expectedDelivery: new Date('2026-03-12'),
      actualDelivery: new Date('2026-03-11'),
      status: 'Delivered',
      priority: 'Express',
      shippingCost: 6400.00,
      warehouseId: w1.id,
      supplierId: s5.id,
    },
    {
      trackingId: 'TRK-IN-88405',
      destination: 'Rajarhat IT Hub, Kolkata, West Bengal',
      shipmentDate: new Date('2026-03-19'),
      expectedDelivery: new Date('2026-03-24'),
      actualDelivery: new Date('2026-03-23'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 5800.00,
      warehouseId: w4.id,
      supplierId: s4.id,
    },
    {
      trackingId: 'TRK-IN-88406',
      destination: 'Sanand Industrial Estate, Ahmedabad, Gujarat',
      shipmentDate: new Date('2026-04-08'),
      expectedDelivery: new Date('2026-04-14'),
      actualDelivery: new Date('2026-04-14'),
      status: 'Delivered',
      priority: 'High',
      shippingCost: 12600.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-IN-88407',
      destination: 'Kochi InfoPark Port Terminal, Kerala',
      shipmentDate: new Date('2026-04-20'),
      expectedDelivery: new Date('2026-04-28'),
      actualDelivery: null,
      status: 'Delayed',
      priority: 'High',
      shippingCost: 15400.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-IN-88408',
      destination: 'Sitapura Industrial Area, Jaipur, Rajasthan',
      shipmentDate: new Date('2026-05-06'),
      expectedDelivery: new Date('2026-05-11'),
      actualDelivery: new Date('2026-05-10'),
      status: 'Delivered',
      priority: 'Standard',
      shippingCost: 8700.00,
      warehouseId: w2.id,
      supplierId: s2.id,
    },
    {
      trackingId: 'TRK-IN-88409',
      destination: 'Pithampur SEZ Depot, Indore, Madhya Pradesh',
      shipmentDate: new Date('2026-05-18'),
      expectedDelivery: new Date('2026-05-23'),
      actualDelivery: null,
      status: 'In Transit',
      priority: 'Express',
      shippingCost: 10900.00,
      warehouseId: w1.id,
      supplierId: s1.id,
    },
    {
      trackingId: 'TRK-IN-88410',
      destination: 'Peenya Industrial Phase 3, Bengaluru, Karnataka',
      shipmentDate: new Date('2026-06-02'),
      expectedDelivery: new Date('2026-06-09'),
      actualDelivery: new Date('2026-06-08'),
      status: 'Delivered',
      priority: 'Overnight',
      shippingCost: 16200.00,
      warehouseId: w3.id,
      supplierId: s3.id,
    },
    {
      trackingId: 'TRK-IN-88411',
      destination: 'Guwahati Logistics Park, Assam',
      shipmentDate: new Date('2026-06-14'),
      expectedDelivery: new Date('2026-06-21'),
      actualDelivery: null,
      status: 'Delayed',
      priority: 'High',
      shippingCost: 18900.00,
      warehouseId: w4.id,
      supplierId: s4.id,
    },
    {
      trackingId: 'TRK-IN-88412',
      destination: 'Chandigarh IT Park Hub, Punjab',
      shipmentDate: new Date('2026-06-22'),
      expectedDelivery: new Date('2026-06-27'),
      actualDelivery: null,
      status: 'Pending',
      priority: 'Standard',
      shippingCost: 7900.00,
      warehouseId: w2.id,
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
        name: 'Aarav Mehta',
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
    console.log('Database empty — seeding Indian showcase demo data...');
    await seedEntities();
    console.log('Indian showcase demo data seeded successfully!');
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
