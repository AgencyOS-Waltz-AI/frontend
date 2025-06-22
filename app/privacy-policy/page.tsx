import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
// import { CookieSettingsButton } from '@/components/cookie-consent'
import { Icon } from '@/components/ui/Icon'
import { BackButton } from '@/components/ui/BackButton'

export default function PrivacyPolicyPage() {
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
            <span className="text-gray-900 font-medium">Privacy Policy</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary-50 rounded-full flex items-center justify-center">
                <Icon name="shield" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary-500" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-h2 lg:text-h1 font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Privacy Policy for Waltz-ai.com
            </h1>
            <p className="text-sm sm:text-regular text-gray-600 max-w-2xl mx-auto px-4">
              Effective Date: June 9, 2025
            </p>
          </div>

          {/* Quick Actions */}
          {/* <div className="bg-primary-50 border border-primary-200 rounded-12 sm:rounded-16 p-4 sm:p-6 mb-8 sm:mb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-base sm:text-title-text font-semibold text-primary-800 mb-1 sm:mb-2">
                  Manage Your Privacy Preferences
                </h3>
                <p className="text-sm sm:text-regular-normal text-primary-700">
                  Control how we collect and use your data.
                </p>
              </div>
              <div className="w-full sm:w-auto">
                <CookieSettingsButton />
              </div>
            </div>
          </div> */}

          {/* Content Sections */}
          <div className="space-y-8 sm:space-y-12 lg:space-y-16">
            {/* Introduction */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="info" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Introduction
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  At Waltz-ai, accessible via https://waltz-ai.com, your privacy is a priority. This Privacy Policy explains how we collect, use, and protect your information, including your rights under applicable laws like the <strong>General Data Protection Regulation (GDPR)</strong> and the <strong>California Consumer Privacy Act (CCPA)</strong>. It also outlines our handling of <strong>AI-generated content and data</strong>.
                </p>
              </div>
            </section>

            {/* Information We Collect */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="eye" className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Information We Collect
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  We may collect the following types of information:
                </p>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Personal Information</h3>
                    <ul className="list-disc list-inside text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>Name and email address</li>
                      <li>Company name</li>
                      <li>Billing information</li>
                      <li>IP address</li>
                      <li>Login credentials</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Usage Data</h3>
                    <ul className="list-disc list-inside text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>Pages viewed</li>
                      <li>Time spent on platform</li>
                      <li>Interactions with features</li>
                      <li>Browser and device data</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Generated and Uploaded Content</h3>
                    <ul className="list-disc list-inside text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>Text content</li>
                      <li>Media files</li>
                      <li>AI-generated content</li>
                      <li>User inputs and preferences</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Cookies and Tracking</h3>
                    <p className="text-sm sm:text-regular text-gray-600">
                      Used for analytics, session handling, and feature personalization.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="settings" className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    How We Use Information
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  Your data is used to:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Platform Operations</h3>
                    <ul className="text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>• Operate and improve the platform</li>
                      <li>• Authenticate access</li>
                      <li>• Manage user accounts</li>
                      <li>• Process payments</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Service Enhancement</h3>
                    <ul className="text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>• Analyze usage patterns</li>
                      <li>• Improve performance</li>
                      <li>• Detect fraud</li>
                      <li>• Ensure security</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Sharing of Information */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="globe" className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Sharing of Information
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  We <strong>do not sell</strong> your personal information. We only share it with:
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700"><strong>Service Providers</strong> (e.g., hosting, payments, analytics)</span>
                  </li>
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700"><strong>Authorized Law Enforcement</strong>, if required by law</span>
                  </li>
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700"><strong>Third-party tools</strong> under strict confidentiality agreements</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Data Retention */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="settings" className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Data Retention
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  We retain data as long as necessary to:
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700">Fulfill service requirements</span>
                  </li>
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700">Meet legal, contractual, and operational obligations</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Data Security */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="lock-alt" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Data Security
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  Your data is protected with:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="lock-alt" className="w-4 h-4 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Encrypted Storage</h4>
                    <p className="text-xs text-gray-600 mt-1">Data encrypted at rest</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="shield" className="w-4 h-4 text-green-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Secure Transfer</h4>
                    <p className="text-xs text-gray-600 mt-1">Encrypted data transfer</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="settings" className="w-4 h-4 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-gray-900 text-sm">Access Control</h4>
                    <p className="text-xs text-gray-600 mt-1">Strict authentication</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="shield" className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Your Rights
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-6 sm:space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Under GDPR (EU residents)</h3>
                    <ul className="text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>• Right to access, correct, or delete your data</li>
                      <li>• Right to object to or restrict processing</li>
                      <li>• Right to data portability</li>
                      <li>• Right to lodge a complaint with a supervisory authority</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Under CCPA (California residents)</h3>
                    <ul className="text-sm sm:text-regular text-gray-600 space-y-1">
                      <li>• Right to know what data we collect and how we use it</li>
                      <li>• Right to request deletion of your data</li>
                      <li>• Right to opt out of sale (we do not sell data)</li>
                      <li>• Right to non-discrimination for exercising your rights</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  To make a request, email us at <a href="mailto:privacy@waltz-ai.com" className="text-gray-700 hover:text-primary-500 transition-colors">privacy@waltz-ai.com</a>.
                </p>
              </div>
            </section>

            {/* AI-Specific Disclosures */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="info" className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    AI-Specific Disclosures
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Data Input</h3>
                    <p className="text-sm sm:text-regular text-gray-600">
                      Content you provide may be processed by AI models for generating responses, designs, or suggestions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Data Use</h3>
                    <p className="text-sm sm:text-regular text-gray-600">
                      AI outputs are generated in real-time and are not reused for training unless explicit consent is obtained.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Accuracy</h3>
                    <p className="text-sm sm:text-regular text-gray-600">
                      AI outputs may contain errors or require review before publication.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-h6 font-semibold text-gray-900 mb-2">Transparency</h3>
                    <p className="text-sm sm:text-regular text-gray-600">
                      Users should not rely on AI outputs for critical decision-making without human oversight.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Cookies and Tracking Technologies */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="cookie" className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Cookies and Tracking Technologies
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  We use cookies to:
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700">Remember user sessions</span>
                  </li>
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700">Analyze traffic</span>
                  </li>
                  <li className="flex items-start gap-3 sm:gap-4">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-500 rounded-full mt-2 sm:mt-3 flex-shrink-0"></div>
                    <span className="text-sm sm:text-regular text-gray-700">Personalize content and improve UX</span>
                  </li>
                </ul>
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  You can manage your cookie settings via your browser or system preferences. For more details, see our <Link href="/cookie-policy" className="link">Cookie Policy</Link>.
                </p>
              </div>
            </section>

            {/* International Transfers */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="globe" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    International Transfers
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  Your data may be processed outside your home country. We use standard contractual clauses and other safeguards when transferring data internationally.
                </p>
              </div>
            </section>

            {/* Children's Privacy */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="shield" className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Children&apos;s Privacy
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  Waltz-ai is not designed for children under 13 (or under 16 under GDPR). We do not knowingly collect personal information from minors.
                </p>
              </div>
            </section>

            {/* Changes to This Policy */}
            <section>
              <div className="flex items-start gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="info" className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 lg:text-h2 font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                    Changes to This Policy
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  We may update this policy. Material changes will be notified via email or in-app notification.
                </p>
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
                    Contact
                  </h2>
                </div>
              </div>

              <div className="ml-0 sm:ml-16 space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-regular text-gray-600 leading-relaxed">
                  For questions or requests:
                </p>
                <div className="space-y-2 sm:space-y-3">
                  <p className="text-sm sm:text-regular text-gray-700">
                    <strong>Email:</strong>{' '}
                    <a 
                      href="mailto:privacy@waltz-ai.com" 
                      className="text-gray-700 hover:text-primary-500 transition-colors"
                    >
                      privacy@waltz-ai.com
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