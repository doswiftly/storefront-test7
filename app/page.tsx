import { headers } from "next/headers";

// Shop configuration from Dispatch Worker headers
interface ShopConfig {
  shopId: string;
  shopSlug: string;
  templateName: string;
  templateVersion: string;
  apiUrl: string;
  currency: string;
}

async function getShopConfig(): Promise<ShopConfig | null> {
  const headersList = await headers();
  const configHeader = headersList.get("x-shop-config");

  if (configHeader) {
    try {
      return JSON.parse(configHeader);
    } catch {
      return null;
    }
  }

  // Fallback to individual headers
  const shopSlug = headersList.get("x-shop-slug");
  const apiUrl = headersList.get("x-api-url");

  if (shopSlug) {
    return {
      shopId: headersList.get("x-shop-id") || "",
      shopSlug,
      templateName: "unknown",
      templateVersion: "unknown",
      apiUrl: apiUrl || process.env.NEXT_PUBLIC_API_URL || "",
      currency: "PLN",
    };
  }

  // Development fallback to env vars
  return {
    shopId: "",
    shopSlug: process.env.NEXT_PUBLIC_SHOP_SLUG || "",
    templateName: "development",
    templateVersion: "0.0.0",
    apiUrl: process.env.NEXT_PUBLIC_API_URL || "",
    currency: "PLN",
  };
}

export default async function Home() {
  const config = await getShopConfig();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to your storefront :)</h1>
      <p className="text-lg text-gray-600 mb-8">
        Your DoSwiftly Commerce storefront is ready to be customized.
      </p>

      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Configuration</h2>
        <dl className="space-y-2">
          <div>
            <dt className="text-sm text-gray-500">Shop Slug</dt>
            <dd className="font-mono text-sm">
              {config?.shopSlug || "Not configured"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">API URL</dt>
            <dd className="font-mono text-sm">
              {config?.apiUrl || "Not configured"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Template</dt>
            <dd className="font-mono text-sm">
              {config?.templateName} v{config?.templateVersion}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Currency</dt>
            <dd className="font-mono text-sm">{config?.currency}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500 mb-4">Next steps:</p>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>1. Build your storefront components</li>
          <li>2. Connect to the GraphQL API</li>
          <li>3. Customize the design</li>
        </ul>
      </div>
    </div>
  );
}
