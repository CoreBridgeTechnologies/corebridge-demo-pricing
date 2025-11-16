import React, { useState } from 'react'

interface PricingTier {
  name: string
  credits: number
  pricePerCredit: number
  totalPrice: number
  description: string
  features: string[]
  highlighted?: boolean
}

const PricingPage: React.FC = () => {
  const [subscriptionDuration, setSubscriptionDuration] = useState<number>(1)

  // Calculate discount based on duration
  const getDiscount = (years: number): number => {
    if (years === 3) return 0.10 // 10% discount
    if (years === 5) return 0.15 // 15% discount
    return 0 // No discount for 1 year
  }

  // Calculate discounted price per credit
  const getDiscountedPricePerCredit = (basePrice: number, years: number): number => {
    const discount = getDiscount(years)
    return basePrice * (1 - discount)
  }

  // Calculate total price for the subscription period
  const getTotalPrice = (basePricePerCredit: number, credits: number, years: number): number => {
    const discountedPrice = getDiscountedPricePerCredit(basePricePerCredit, years)
    return discountedPrice * credits * years
  }

  // Calculate savings amount
  const getSavings = (basePricePerCredit: number, credits: number, years: number): number => {
    const originalTotal = basePricePerCredit * credits * years
    const discountedTotal = getTotalPrice(basePricePerCredit, credits, years)
    return originalTotal - discountedTotal
  }
  const aLaCarte: PricingTier = {
    name: 'A La Carte',
    credits: 1,
    pricePerCredit: 800,
    totalPrice: 800,
    description: 'Pay as you go - run any of our consulting modules. Only pay for what you need.',
    features: [
      'Pay per credit',
      'Access to all consulting modules',
      'No commitment required',
      'Flexible usage',
      'On-demand support'
    ]
  }

  const subscriptionTiers: PricingTier[] = [
    {
      name: 'Basic',
      credits: 100,
      pricePerCredit: 400,
      totalPrice: 40000,
      description: 'Perfect for small teams getting started',
      features: [
        '100 consulting credits per year',
        'Proprietary storage platform access',
        'API-based storage in your environment',
        'Phone support',
        'Access to marketplace'
      ]
    },
    {
      name: 'Standard',
      credits: 250,
      pricePerCredit: 350,
      totalPrice: 87500,
      description: 'Ideal for growing businesses',
      features: [
        '250 consulting credits per year',
        'Proprietary storage platform access',
        'API-based storage in your environment',
        'Phone support',
        'Access to marketplace'
      ],
      highlighted: true
    },
    {
      name: 'Advanced',
      credits: 500,
      pricePerCredit: 300,
      totalPrice: 150000,
      description: 'For established organizations',
      features: [
        '500 consulting credits per year',
        'Proprietary storage platform access',
        'API-based storage in your environment',
        'Phone support',
        'Access to marketplace'
      ]
    }
  ]

  const enterprise = {
    name: 'Enterprise',
    description: 'Custom solutions for large-scale operations',
    features: [
      '100+ credits per year',
      'Custom pricing',
      'Dedicated account manager',
      'Priority support',
      'Custom integrations',
      'SLA guarantees',
      'Training & onboarding',
      'All subscription features'
    ]
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Flexible pricing options to meet your consulting needs
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-12">
          {/* Column 1: A La Carte */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-8 h-full flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {aLaCarte.name}
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                  {aLaCarte.description}
                </p>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    {formatCurrency(aLaCarte.pricePerCredit)}
                  </div>
                  <div className="text-sm text-gray-500">per credit</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {aLaCarte.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button className="w-full bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-900 transition-colors">
                Get Started
              </button>
            </div>
          </div>

          {/* Columns 2-4: Subscription Tiers (Grouped) */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl shadow-lg border-2 border-primary-200 p-6">
              {/* Group Header */}
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Subscription Plans
                </h2>
                <p className="text-gray-600 mb-6">
                  Annual subscriptions with volume discounts
                </p>
                
                {/* Duration Slider */}
                <div className="bg-white rounded-xl p-6 border-2 border-primary-200 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-gray-700">
                      Subscription Duration
                    </span>
                    <span className="text-lg font-bold text-primary-600">
                      {subscriptionDuration} {subscriptionDuration === 1 ? 'Year' : 'Years'}
                      {getDiscount(subscriptionDuration) > 0 && (
                        <span className="ml-2 text-sm text-green-600">
                          ({Math.round(getDiscount(subscriptionDuration) * 100)}% off)
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="1"
                      max="5"
                      step="2"
                      value={subscriptionDuration}
                      onChange={(e) => setSubscriptionDuration(Number(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #0ea5e9 0%, #0ea5e9 ${((subscriptionDuration - 1) / 4) * 100}%, #e5e7eb ${((subscriptionDuration - 1) / 4) * 100}%, #e5e7eb 100%)`
                      }}
                    />
                    <div className="flex justify-between mt-2">
                      <button
                        onClick={() => setSubscriptionDuration(1)}
                        className={`text-sm font-semibold px-3 py-1 rounded-lg transition-colors ${
                          subscriptionDuration === 1
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-600 hover:text-primary-600'
                        }`}
                      >
                        1 Year
                      </button>
                      <button
                        onClick={() => setSubscriptionDuration(3)}
                        className={`text-sm font-semibold px-3 py-1 rounded-lg transition-colors ${
                          subscriptionDuration === 3
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-600 hover:text-primary-600'
                        }`}
                      >
                        3 Years
                        <span className="ml-1 text-xs text-green-600">(10% off)</span>
                      </button>
                      <button
                        onClick={() => setSubscriptionDuration(5)}
                        className={`text-sm font-semibold px-3 py-1 rounded-lg transition-colors ${
                          subscriptionDuration === 5
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-600 hover:text-primary-600'
                        }`}
                      >
                        5 Years
                        <span className="ml-1 text-xs text-green-600">(15% off)</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Three Columns for Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {subscriptionTiers.map((tier, index) => {
                  const discountedPricePerCredit = getDiscountedPricePerCredit(
                    tier.pricePerCredit,
                    subscriptionDuration
                  )
                  const totalPrice = getTotalPrice(
                    tier.pricePerCredit,
                    tier.credits,
                    subscriptionDuration
                  )
                  const savings = getSavings(
                    tier.pricePerCredit,
                    tier.credits,
                    subscriptionDuration
                  )
                  const discount = getDiscount(subscriptionDuration)

                  return (
                    <div
                      key={index}
                      className={`bg-white rounded-xl p-6 border-2 ${
                        tier.highlighted
                          ? 'border-primary-500 shadow-xl scale-105'
                          : 'border-gray-200'
                      } transition-transform`}
                    >
                      {tier.highlighted && (
                        <div className="bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                          POPULAR
                        </div>
                      )}
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {tier.name}
                      </h4>
                      <p className="text-xs text-gray-600 mb-4">
                        {tier.description}
                      </p>
                      <div className="mb-4">
                        {discount > 0 && (
                          <div className="mb-2">
                            <span className="text-xs text-gray-500 line-through">
                              {formatCurrency(tier.pricePerCredit)}
                            </span>
                            <span className="ml-2 text-xs text-green-600 font-semibold">
                              Save {Math.round(discount * 100)}%
                            </span>
                          </div>
                        )}
                        <div className="text-3xl font-bold text-gray-900 mb-1">
                          {formatCurrency(discountedPricePerCredit)}
                        </div>
                        <div className="text-xs text-gray-500">
                          per credit
                        </div>
                        <div className="text-sm text-gray-600 mt-2">
                          {tier.credits} credits/year × {subscriptionDuration} {subscriptionDuration === 1 ? 'year' : 'years'}
                        </div>
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="text-lg font-semibold text-primary-600">
                            {formatCurrency(totalPrice)}
                          </div>
                          <div className="text-xs text-gray-500">
                            Total for {subscriptionDuration} {subscriptionDuration === 1 ? 'year' : 'years'}
                          </div>
                          {savings > 0 && (
                            <div className="text-xs text-green-600 font-semibold mt-1">
                              You save {formatCurrency(savings)}!
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                          tier.highlighted
                            ? 'bg-primary-600 text-white hover:bg-primary-700'
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                      >
                        Choose {tier.name}
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Reconverged Features Section */}
              <div className="bg-white rounded-xl p-6 border-2 border-primary-200">
                <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">
                  All Subscription Plans Include:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Proprietary Storage Platform
                      </div>
                      <div className="text-sm text-gray-600">
                        API-based storage in your environment
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Phone Support
                      </div>
                      <div className="text-sm text-gray-600">
                        Direct access to our support team
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Marketplace Access
                      </div>
                      <div className="text-sm text-gray-600">
                        Access to our full marketplace
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Annual Credits
                      </div>
                      <div className="text-sm text-gray-600">
                        Use credits throughout the year
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 5: Enterprise */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg border-2 border-gray-700 p-8 h-full flex flex-col text-white">
              <div className="flex-1">
                <div className="bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                  CUSTOM
                </div>
                <h3 className="text-2xl font-bold mb-2">{enterprise.name}</h3>
                <p className="text-sm text-gray-300 mb-6">
                  {enterprise.description}
                </p>
                <div className="mb-6">
                  <div className="text-4xl font-bold mb-1">Custom</div>
                  <div className="text-sm text-gray-400">100+ credits/year</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {enterprise.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-gray-200">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button className="w-full bg-yellow-400 text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Need Help Choosing?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our team is here to help you find the perfect plan for your needs.
            Contact us for a personalized consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Schedule a Demo
            </button>
            <button className="bg-gray-100 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PricingPage

