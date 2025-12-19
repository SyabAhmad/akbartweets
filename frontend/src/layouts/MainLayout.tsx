import { SHARED_CONFIG } from "../../../shared-constants";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {SHARED_CONFIG.APP_NAME}
          </h1>
          <p className="text-gray-600">Share your thoughts with the world</p>
        </header>
        {children}
      </div>
    </div>
  );
}
