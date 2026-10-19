const shippingRules = {
  lightPackageMaxWeight: 1000,
  mediumPackageMaxWeight: 3000,
  lightPackageCost: 49,
  mediumPackageCost: 89,
  heavyPackageCost: 149,
  freeShippingOrderValue: 2000,
  freeShippingMembershipLevel: "PREMIUM",
};

const cart = {
  user: {
    id: "user-842",
    firstName: "Noor",
    lastName: "Ek",
    avatar: "https://placehold.co/160x160/d1fae5/065f46?text=NE",
    membershipLevel: "BASIC",
    address: {
      street: "Storgatan 8",
      zip: "582 23",
      city: "Linköping",
    },
  },
  items: [
    {
      product: {
        id: "prod-124",
        name: "Trådlösa hörlurar",
        brand: {
          name: "North Sound",
          logo: "https://placehold.co/96x96/111827/ffffff?text=NS",
        },
        price: 299,
        currency: "SEK",
        image:
          "https://images.unsplash.com/photo-1545127398-14699f92334b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        weightInGrams: 579,
        stock: 47,
      },
      quantity: 2,
    },
    {
      product: {
        id: "prod-208",
        name: "Mekaniskt tangentbord",
        brand: {
          name: "Key Works",
          logo: "https://placehold.co/96x96/312e81/ffffff?text=KW",
        },
        price: 849,
        currency: "SEK",
        image:
          "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        weightInGrams: 920,
        stock: 18,
      },
      quantity: 1,
    },
    {
      product: {
        id: "prod-311",
        name: "USB-C-hubb",
        brand: {
          name: "Port Lab",
          logo: "https://placehold.co/96x96/0f766e/ffffff?text=PL",
        },
        price: 399,
        currency: "SEK",
        image:
          "https://plus.unsplash.com/premium_photo-1764113096548-11270b5febed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        weightInGrams: 180,
        stock: 31,
      },
      quantity: 1,
    },
  ],
};

const calculateLineValue = (item) => {
  // TODO: Returnera priset för hela varukorgsraden.
  return 0;
};

const calculateLineWeight = (item) => {
  // TODO: Returnera vikten för hela varukorgsraden.
  return 0;
};

const calculateWeightBasedShipping = (totalWeight) => {
  // TODO: Returnera rätt fraktkostnad från shippingRules.
  return 0;
};

const calculateShipping = (totalWeight, orderValue, membershipLevel) => {
  // TODO: Beräkna viktfrakten och kontrollera båda reglerna för fri frakt.
  return {
    cost: 0,
    explanation: "Fraktreglerna är inte färdiga ännu.",
  };
};

const calculateCartSummary = (cartData) => {
  let orderValue = 0;
  let totalWeight = 0;

  // TODO: Besök varje objekt i cartData.items med forEach.
  // Anropa radfunktionerna och bygg upp båda ackumulatorerna.

  const shipping = calculateShipping(
    totalWeight,
    orderValue,
    cartData.user.membershipLevel,
  );

  return {
    orderValue,
    totalWeight,
    shippingCost: shipping.cost,
    shippingExplanation: shipping.explanation,
    amountToPay: orderValue + shipping.cost,
  };
};

// Färdig hjälpkod för gränssnittet. Ändra inte koden under denna kommentar.
const formatCurrency = (value, currency) => {
  return `${value} ${currency === "SEK" ? "kr" : currency}`;
};

const renderCartItem = (item) => {
  const article = document.createElement("article");
  article.className =
    "grid gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:grid-cols-[112px_1fr_auto] sm:items-center";

  article.innerHTML = `
    <img
      class="h-28 w-28 rounded-2xl bg-stone-100 object-cover"
      src="${item.product.image}"
      alt="${item.product.name}"
    />
    <div>
      <p class="text-sm font-medium text-emerald-700">${item.product.brand.name}</p>
      <h2 class="text-lg font-bold">${item.product.name}</h2>
      <p class="mt-1 text-sm text-stone-500">${item.product.weightInGrams} g per styck</p>
      <p class="mt-2 text-sm font-medium">Antal: ${item.quantity}</p>
    </div>
    <p class="text-xl font-bold">${formatCurrency(calculateLineValue(item), item.product.currency)}</p>
  `;

  return article;
};

const renderCheckout = (cartData, summary) => {
  document.querySelector("#customer-avatar").src = cartData.user.avatar;
  document.querySelector("#customer-name").textContent =
    `${cartData.user.firstName} ${cartData.user.lastName}`;
  document.querySelector("#membership-level").textContent =
    cartData.user.membershipLevel === "PREMIUM" ? "Premium-medlem" : "Medlem";

  const cartItemsElement = document.querySelector("#cart-items");
  cartItemsElement.replaceChildren();

  cartData.items.forEach((item) => {
    cartItemsElement.append(renderCartItem(item));
  });

  document.querySelector("#order-value").textContent = formatCurrency(
    summary.orderValue,
    "SEK",
  );
  document.querySelector("#total-weight").textContent =
    `${summary.totalWeight} g`;
  document.querySelector("#shipping-cost").textContent =
    summary.shippingCost === 0
      ? "Fri frakt"
      : formatCurrency(summary.shippingCost, "SEK");
  document.querySelector("#shipping-explanation").textContent =
    summary.shippingExplanation;
  document.querySelector("#amount-to-pay").textContent = formatCurrency(
    summary.amountToPay,
    "SEK",
  );
};

const summary = calculateCartSummary(cart);

console.log("Ordersammanfattning", summary);
renderCheckout(cart, summary);
