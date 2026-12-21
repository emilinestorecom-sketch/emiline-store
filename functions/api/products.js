export async function onRequestGet(context) {
  const { env } = context;

  try {
    const response = await fetch("https://developers.cjdropshipping.com/api2.0/v1/product/list", {
      method: "POST",
      headers: {
        "CJ-Access-Token": env.CJ_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        pageNum: 1,
        pageSize: 50
      })
    });

    const data = await response.json();

    if (!data.data || !data.data.list) {
      return Response.json({ error: "No products found" }, { status: 400 });
    }

    const products = data.data.list.map((item, index) => ({
      id: item.pid || index + 1,
      title: item.productNameEn || item.productName,
      aisle: item.categoryName || "General",
      price: Math.round((item.sellPrice || item.price) * 1.25 * 100) / 100,
      image: item.productImage || item.bigImage,
      badge: item.warehouse === "US" ? "us" : "china",
      stars: 4,
      reviews: 100 + (index * 7) % 200,
      description: item.description || "Quality product from CJ Dropshipping."
    }));

    return Response.json(products);
  } catch (err) {
    return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
