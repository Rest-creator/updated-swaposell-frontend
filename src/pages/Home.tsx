import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  TrendingUp,
  Users,
  Shield,
  Zap,
  Star,
  ArrowRight,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { sampleProducts, sampleUsers } from "../data/dummyData";

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredProducts = sampleProducts.slice(0, 8);
  const topSellers = sampleUsers.slice(0, 4);

  const handleMessage = (sellerId: string) => {
    navigate("/messages");
  };

  return (
    <div className="min-h-screen">
      {/* Featured Products */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onLike={(id) => console.log("Like", id)}
                onSave={(id) => console.log("Save", id)}
                onMessage={handleMessage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="text-xl font-bold text-white">Swaposell</span>
              </div>
              <p className="text-neutral-400 mb-4 max-w-md">
                Swaposell is a product of{" "}
                <span className="font-semibold text-white">
                  RESTK Solutions (PVT) Ltd
                </span>
                in partnership with{" "}
                <span className="font-semibold text-white">ZCHPC</span>. The
                social marketplace where community and commerce come together.
                Buy, sell, and discover with confidence. Visit us at:{" "}
                <a
                  href="https://swaposell.zchpc.ac.zw"
                  className="text-white underline"
                >
                  swaposell.zchpc.ac.zw
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Safety
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-700 mt-8 pt-8 text-center">
            <p className="text-neutral-400 text-sm">
              © 2025 RESTK Solutions (PVT) Ltd. All rights reserved. Swaposell
              is proudly built in partnership with{" "}
              <span className="font-semibold text-white">ZCHPC</span> ❤️ Visit
              us at:{" "}
              <a
                href="https://swaposell.zchpc.ac.zw"
                className="text-white underline"
              >
                swaposell.zchpc.ac.zw
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
