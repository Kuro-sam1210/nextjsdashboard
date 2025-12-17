import * as logos from "@/assets/logos";

export async function getTopProducts() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return [
    {
      image: "/images/product/product-01.png",
      name: "Wireless Headphones Pro",
      category: "Audio",
      price: 189,
      sold: 45,
      profit: 78,
    },
    {
      image: "/images/product/product-02.png",
      name: "Gaming Mechanical Keyboard",
      category: "Gaming",
      price: 129,
      sold: 28,
      profit: 92,
    },
    {
      image: "/images/product/product-03.png",
      name: "4K Ultra HD Monitor",
      category: "Displays",
      price: 399,
      sold: 16,
      profit: 156,
    },
    {
      image: "/images/product/product-04.png",
      name: "Smart Home Hub",
      category: "Smart Devices",
      price: 89,
      sold: 67,
      profit: 34,
    },
  ];
}

export async function getInvoiceTableData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1400));

  return [
    {
      name: "Starter Plan",
      price: 0.0,
      date: "2024-11-15T12:00:00.000Z",
      status: "Paid",
    },
    {
      name: "Professional Plan",
      price: 79.0,
      date: "2024-11-10T14:30:00.000Z",
      status: "Paid",
    },
    {
      name: "Enterprise Plan",
      price: 149.0,
      date: "2024-11-08T09:15:00.000Z",
      status: "Unpaid",
    },
    {
      name: "Professional Plan",
      price: 79.0,
      date: "2024-11-05T16:45:00.000Z",
      status: "Pending",
    },
  ];
}

export async function getTopChannels() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return [
    {
      name: "Direct Traffic",
      visitors: 8921,
      revenues: 12450,
      sales: 8921,
      conversion: 3.72,
      logo: logos.google,
    },
    {
      name: "Social Media",
      visitors: 6743,
      revenues: 9876,
      sales: 6743,
      conversion: 2.18,
      logo: logos.x,
    },
    {
      name: "Email Marketing",
      visitors: 5432,
      revenues: 8765,
      sales: 5432,
      conversion: 4.15,
      logo: logos.github,
    },
    {
      name: "Search Engines",
      visitors: 12345,
      revenues: 15678,
      sales: 12345,
      conversion: 1.89,
      logo: logos.vimeo,
    },
    {
      name: "Referral Links",
      visitors: 4321,
      revenues: 6789,
      sales: 4321,
      conversion: 5.23,
      logo: logos.facebook,
    },
  ];
}
