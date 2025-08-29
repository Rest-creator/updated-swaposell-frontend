import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Star,
  Package,
  Heart,
  MessageCircle,
  Settings,
  Shield,
  PlusCircle,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { sampleUsers, sampleProducts } from "../data/dummyData";

export const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<"listings" | "saved" | "reviews">(
    "listings"
  );

  // Find the user (in a real app, this would be an API call)
  const user = sampleUsers.find((u) => u.id === id) || sampleUsers[0]; // Default to first user if not found
  const isOwnProfile = !id || id === "1"; // Assume user 1 is the current user

  // Get user's products
  const userProducts = sampleProducts.filter((p) => p.seller.id === user.id);

  // Get saved products (mock data)
  const savedProducts = sampleProducts.filter((p) => p.isSaved);

  const formatJoinDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
    });
  };

  const tabs = [
    {
      key: "listings",
      label: `Listings (${userProducts.length})`,
      icon: Package,
    },
    { key: "saved", label: `Saved (${savedProducts.length})`, icon: Heart },
    { key: "reviews", label: `Reviews (${user.totalReviews})`, icon: Star },
  ];

  const handleProductAction = (
    productId: string,
    action: "like" | "save" | "message"
  ) => {
    console.log(`${action} product ${productId}`);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Profile Header */}
        <div className="card-elevated p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
                {user.isOnline && (
                  <div className="status-online absolute -bottom-1 -right-1 w-6 h-6 border-4 border-white" />
                )}
              </div>

              <div className="text-center sm:text-left">
                <div className="flex items-center gap-2 justify-center sm:justify-start mb-2">
                  <h1 className="text-2xl font-bold text-neutral-800">
                    {user.name}
                  </h1>
                  {user.isVerified && (
                    <div className="flex items-center gap-1 verified-badge">
                      <Shield className="w-3 h-3" />
                      Verified
                    </div>
                  )}
                </div>

                <p className="text-neutral-600 mb-1">@{user.username}</p>

                {user.bio && (
                  <p className="text-neutral-700 mb-3 max-w-md">{user.bio}</p>
                )}

                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {user.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {formatJoinDate(user.joinDate)}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 sm:ml-auto">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-neutral-800">
                    {user.totalSales}
                  </div>
                  <div className="text-sm text-neutral-600">Sales</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-5 h-5 fill-current text-warning" />
                    <span className="text-2xl font-bold text-neutral-800">
                      {user.trustScore}
                    </span>
                  </div>
                  <div className="text-sm text-neutral-600">Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-800">
                    {user.totalReviews}
                  </div>
                  <div className="text-sm text-neutral-600">Reviews</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4">
                {isOwnProfile ? (
                  <div>
                    <button className="btn-neutral flex items-center w-full gap-2 flex-1">
                      <Settings className="w-4 h-4" />
                      Edit Profile
                    </button>
                    <button className="btn-neutral flex items-center gap-2 flex-1">
                      <PlusCircle className="w-4 h-4" />
                      Add Product
                    </button>
                  </div>
                ) : (
                  <>
                    <button className="btn-brand flex items-center gap-2 flex-1">
                      <MessageCircle className="w-4 h-4" />
                      Message
                    </button>
                    <button className="btn-neutral px-4">
                      <Heart className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card-elevated">
          {/* Tab Navigation */}
          <div className="border-b border-neutral-200">
            <div className="flex">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.key
                        ? "text-brand-primary border-b-2 border-brand-primary bg-brand-secondary/50"
                        : "text-neutral-600 hover:text-neutral-800 hover:bg-neutral-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Listings Tab */}
            {activeTab === "listings" && (
              <div>
                {userProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onLike={(id) => handleProductAction(id, "like")}
                        onSave={(id) => handleProductAction(id, "save")}
                        onMessage={(id) => handleProductAction(id, "message")}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Package className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                      {isOwnProfile
                        ? "You haven't listed anything yet"
                        : "No listings yet"}
                    </h3>
                    <p className="text-neutral-600">
                      {isOwnProfile
                        ? "Start selling by creating your first listing!"
                        : `${user.name} hasn't posted any products yet.`}
                    </p>
                    {isOwnProfile && (
                      <button className="btn-brand mt-4">Create Listing</button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Saved Tab */}
            {activeTab === "saved" && (
              <div>
                {isOwnProfile ? (
                  savedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {savedProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onLike={(id) => handleProductAction(id, "like")}
                          onSave={(id) => handleProductAction(id, "save")}
                          onMessage={(id) => handleProductAction(id, "message")}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Heart className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                        No saved products yet
                      </h3>
                      <p className="text-neutral-600">
                        Save products you're interested in to view them here
                        later.
                      </p>
                    </div>
                  )
                ) : (
                  <div className="text-center py-12">
                    <Heart className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                      Private collection
                    </h3>
                    <p className="text-neutral-600">
                      This user's saved products are private.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div className="space-y-4">
                {/* Placeholder reviews */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="border border-neutral-200 rounded-lg p-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={`https://images.unsplash.com/photo-${
                          1500000000000 + i * 1000000
                        }?w=40&h=40&fit=crop&crop=face`}
                        alt="Reviewer"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-neutral-800">
                            Reviewer {i}
                          </span>
                          <div className="flex items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className="w-4 h-4 fill-current text-warning"
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-neutral-700 text-sm">
                          Great seller! Fast shipping and exactly as described.
                          Would definitely buy again.
                        </p>
                        <p className="text-neutral-500 text-xs mt-2">
                          2 weeks ago • iPhone 14 Pro Max
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {user.totalReviews === 0 && (
                  <div className="text-center py-12">
                    <Star className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                      No reviews yet
                    </h3>
                    <p className="text-neutral-600">
                      {isOwnProfile
                        ? "Complete your first sale to start getting reviews!"
                        : `${user.name} hasn't received any reviews yet.`}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
