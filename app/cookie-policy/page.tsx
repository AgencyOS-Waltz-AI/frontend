import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { CookieSettingsButton } from '@/components/cookie-consent'
// import { Cookie, Shield, Info, Globe, Lock, Eye, Settings, Users, FileText } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { BackButton } from '@/components/ui/BackButton'

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src='/images/waltzlogo.svg'
                alt='Waltz AI'
                width={108}
                height={40}
                className='h-[28px] w-[100px] sm:h-[32px] sm:w-[120px] lg:h-[40px] lg:w-[150px] flex-shrink-0'
                style={{ objectFit: 'contain' }}
                priority
              />
            </Link>

            {/* Back Button */}
            <BackButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="py-6 sm:py-8 lg:py-12 pb-48 sm:pb-40 lg:pb-36">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm sm:text-regular-normal text-gray-500 mb-4 sm:mb-6 lg:mb-8">
            <Link href="/" className="hover:text-gray-700 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Cookie Policy</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary-50 rounded-full flex items-center justify-center">
                <Icon name="cookie" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary-500" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-h2 lg:text-h1 font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Waltz-AI Full Cookie Policy (GDPR/CCPA-Compliant)
            </h1>
            <p className="text-sm sm:text-regular text-gray-600 max-w-2xl mx-auto px-4">
              Effective Date: June 9, 2025
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bg-primary-50 border border-primary-200 rounded-12 sm:rounded-16 p-4 sm:p-6 mb-8 sm:mb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-base sm:text-title-text font-semibold text-primary-800 mb-1 sm:mb-2">
                  Manage Your Cookie Preferences
                </h3>
                <p className="text-sm sm:text-regular-normal text-primary-700">
                  Control which cookies we use and customize your privacy settings.
                </p>
              </div>
              <div className="w-full sm:w-auto">
                <CookieSettingsButton />
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8 sm:space-y-12 lg:space-y-16">
            {/* What is GDPR */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                    <Icon name="info" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                  </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    What is GDPR?
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <h3 className="text-lg sm:text-h6 font-semibold text-gray-900">A Brief Overview</h3>
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  GDPR, or the General Data Protection Regulation, is a data privacy regulation enacted by the European Union. It was approved in 2016 and became enforceable on May 25, 2018, replacing earlier privacy directives. GDPR governs how businesses collect, use, store, and manage personal data of individuals in the EU/EEA, and grants individuals explicit rights over their personal data.
                </p>
              </div>
            </section>

            {/* GDPR Rights */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="shield" className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    What Are My Rights Under the GDPR?
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  The GDPR grants individuals in the EU/EEA the following seven rights regarding their personal information:
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to transparent communication</strong> – Know where your personal data goes and how it&apos;s used.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to basic information</strong> – Understand why and how your data is collected.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to access</strong> – Request a copy of the personal data held about you.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to be forgotten</strong> – Request deletion of your personal data.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to restrict processing</strong> – Limit how your data is used.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to data portability</strong> – Transfer your data between services.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Right to object to processing</strong> – Object to your data being used in certain ways.</p>
                  </div>
                </div>
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  Please refer to our <Link href="/privacy-policy" className="link">Privacy Policy</Link> for full details.
                </p>
              </div>
            </section>

            {/* GDPR Compliance */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="lock-alt" className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Our GDPR Compliance
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-6 sm:space-y-8">
                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">How Does the GDPR Affect Waltz-ai?</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                    At Waltz-ai, we take your privacy seriously. We are committed to full GDPR compliance and are transparent about why we collect personal data and how it&apos;s used to improve our services, platform performance, and user experience.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">What Is Waltz-ai Doing to Comply with the GDPR?</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed mb-4 sm:mb-6">To ensure ongoing compliance with the GDPR, Waltz-ai has taken the following actions:</p>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Updated our Terms of Service and Privacy Policy to clearly explain what personal data we collect and how it&apos;s used.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Participated in international data protection frameworks to safeguard EU-to-US data transfers.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Reviewed and updated all third-party vendor agreements to meet GDPR requirements.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Added GDPR-compliant workflows and consent mechanisms for users in the EU/EEA.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Offered a Data Processing Addendum (DPA) for customers who require one.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Implemented opt-in/opt-out capabilities for data collected on the Waltz-ai platform.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Respond promptly to requests related to your GDPR rights (access, correction, deletion, portability, etc.).</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Encrypt personal, lead, and billing data to ensure secure storage and transmission.</p>
                    </div>
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <p className="text-sm sm:text-regular text-gray-700">Maintain secure, GDPR-compliant support and data handling protocols.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Collection */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="eye" className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    What Data Does Waltz-ai Collect?
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">To provide and enhance our platform, we collect the following types of information:</p>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Account Data:</strong> Name, email address, company name.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Platform Usage:</strong> IP address, location, login timestamps, feature usage, browser and device info.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Cookie Data:</strong> Preferences, interactions, and analytics collected via cookies (see cookie section below).</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Payment Information:</strong> Encrypted billing and subscription data.</p>
                  </div>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <p className="text-sm sm:text-regular text-gray-700"><strong>Third-Party Data:</strong> Authentication data, ad performance metrics, and demographics.</p>
                  </div>
                </div>
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  All data is securely encrypted and processed in compliance with {""}
                  <a href="https://gdpr-info.eu/chapter-5/" target="_blank" rel="noopener noreferrer" className="link text-sm sm:text-base">
                    Chapter 5 of the GDPR
                  </a>.
                </p>
              </div>
            </section>

            {/* About Cookies */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="cookie" className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    About This Cookie Policy
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-6 sm:space-y-8">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  This Cookie Policy supplements our Privacy Policy and explains what cookies are, how we use them, and how you can manage them.
                </p>

                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">What Are Cookies?</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed mb-4 sm:mb-6">
                    Cookies are small alphanumeric files stored on your device through your browser. They help remember your settings and improve your experience on Waltz-ai. Cookies may store login preferences, language settings, and page interaction data.
                  </p>
                  
                  <div className="space-y-6 sm:space-y-8">
                    <div>
                      <h4 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">Cookie Types</h4>
                      <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                          <p className="text-sm sm:text-regular text-gray-700"><strong>First-party cookies</strong> – Set by Waltz-ai</p>
                        </div>
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                          <p className="text-sm sm:text-regular text-gray-700"><strong>Third-party cookies</strong> – Set by services we integrate with</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">Cookie Duration</h4>
                      <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                          <p className="text-sm sm:text-regular text-gray-700"><strong>Session cookies</strong> – Expire after you close your browser</p>
                        </div>
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                          <p className="text-sm sm:text-regular text-gray-700"><strong>Persistent cookies</strong> – Remain until manually deleted or expired</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Cookie Categories */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="settings" className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Categories of Cookies We Use
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-6 sm:space-y-8">
                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">1. Essential Cookies</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                    Required for core site functionality like login authentication and security. Waltz-ai cannot function properly without these.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">2. Optimization Cookies</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                    Used for analytics and performance tracking to understand how users interact with Waltz-ai and improve navigation and usability.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">3. Preference-Based Cookies</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                    Help us remember your preferences (e.g., language, region, or font size) to tailor your experience.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-3 sm:mb-4">4. Targeting Cookies</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                    Used to send relevant ads and measure the effectiveness of campaigns. These cookies are set by trusted third-party partners.
                  </p>
                </div>
              </div>
            </section>

            {/* Third-Party Cookies */}
            {/* <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="globe" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    What Third-Party Cookies Do We Use?
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16">
                <div className="bg-yellow-50 border border-yellow-200 rounded-8 sm:rounded-12 p-4 sm:p-6">
                  <p className="text-sm sm:text-regular-normal text-yellow-800">
                    <strong>Note:</strong> This section is placeholder text. Waltz-ai should list providers like Google Analytics, Meta Pixel, etc.
                  </p>
                </div>
              </div>
            </section> */}

            {/* Managing Cookies */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="settings" className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    How to Manage or Block Cookies
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-6 sm:space-y-8">
                <div>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed mb-4 sm:mb-6">You can manage your cookie preferences through:</p>
                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    <li className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <span className="text-sm sm:text-regular text-gray-700">Your browser settings (accept, reject, or delete cookies)</span>
                    </li>
                    <li className="flex items-start gap-3 sm:gap-4">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                      <span className="text-sm sm:text-regular text-gray-700">Waltz-ai&apos;s Cookie Preferences Center</span>
                    </li>
                  </ul>

                  <div className="flex gap-4 mb-6 sm:mb-8">
                    <CookieSettingsButton />
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-8 sm:rounded-12 p-4 sm:p-6 mb-6 sm:mb-8">
                    <p className="text-sm sm:text-regular-normal text-yellow-800">
                      <strong>Note:</strong> Disabling cookies may affect your ability to use some features of Waltz-ai.
                    </p>
                  </div>

                  <div>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed mb-3 sm:mb-4">For more information on ad preferences or opting out of interest-based advertising, visit:</p>
                    <ul className="space-y-1 sm:space-y-2">
                      <li>
                        <a href="https://www.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="link text-sm sm:text-base">
                          Network Advertising Initiative
                        </a>
                      </li>
                      <li>
                        <a href="https://www.aboutads.info/" target="_blank" rel="noopener noreferrer" className="link text-sm sm:text-base">
                          Digital Advertising Alliance
                        </a>
                      </li>
                      <li>
                        <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" className="link text-sm sm:text-base">
                          Your Online Choices – EU
                        </a>
                      </li>
                    </ul>
                    <p className="text-xs sm:text-regular-normal text-gray-500 mt-3 sm:mt-4">
                      <strong>Note:</strong> You must set preferences per browser and device.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="message-1" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Contact Us
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  If you have questions about this Cookie Policy or your data rights, contact us at:
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <p className="text-sm sm:text-regular text-gray-700">
                    <strong>Email:</strong>{' '}
                    <a 
                      href="mailto:info@waltz-ai.com" 
                      className="text-gray-700 hover:text-primary-500 transition-colors"
                    >
                      info@waltz-ai.com
                    </a>
                  </p>
                  <p className="text-xs sm:text-regular-normal text-gray-500">Last updated: June 9, 2025</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}