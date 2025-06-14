import React from 'react'
import { Card } from '@/components/ui/card'
import { CookieSettingsButton } from '@/components/cookie-consent'
import { Shield, Cookie, Eye, Lock, Users, FileText } from 'lucide-react'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are committed to protecting your privacy and ensuring transparency 
            about how we collect, use, and safeguard your personal information.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 mb-8 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">
                Manage Your Privacy Preferences
              </h3>
              <p className="text-sm text-blue-700">
                You can control how we use cookies and process your data at any time.
              </p>
            </div>
            <CookieSettingsButton />
          </div>
        </Card>

        {/* Content */}
        <div className="space-y-8">
          {/* Information We Collect */}
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Eye className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Information We Collect
                </h2>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Information You Provide
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Account information (name, email address, password)</li>
                  <li>Profile information and preferences</li>
                  <li>Content you create using our website builder</li>
                  <li>Communications with our support team</li>
                  <li>Payment information (processed securely by third-party providers)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Information We Collect Automatically
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>Device information (IP address, browser type, operating system)</li>
                  <li>Usage data (pages visited, features used, time spent)</li>
                  <li>Performance and analytics data</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* How We Use Information */}
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  How We Use Your Information
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Service Provision</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Provide and maintain our services</li>
                    <li>• Process your requests and transactions</li>
                    <li>• Customize your experience</li>
                    <li>• Provide customer support</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Improvement & Analytics</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Analyze usage patterns and trends</li>
                    <li>• Improve our services and features</li>
                    <li>• Develop new products and services</li>
                    <li>• Ensure security and prevent fraud</li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          {/* Cookies and Tracking */}
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Cookie className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Cookies and Tracking Technologies
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">
                We use cookies and similar technologies to enhance your experience, analyze usage, 
                and provide personalized content. You have control over these preferences.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Essential Cookies</h3>
                  <p className="text-sm text-gray-600">
                    Required for the website to function properly. These cannot be disabled.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Analytics Cookies</h3>
                  <p className="text-sm text-gray-600">
                    Help us understand how visitors interact with our website.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Marketing Cookies</h3>
                  <p className="text-sm text-gray-600">
                    Used to track visitors across websites for advertising purposes.
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Preference Cookies</h3>
                  <p className="text-sm text-gray-600">
                    Remember your settings and preferences for a personalized experience.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Manage Your Cookie Preferences:</strong> You can control which cookies 
                  we use by clicking the &quot;Cookie Settings&quot; button above or in our website footer.
                </p>
              </div>
            </div>
          </Card>

          {/* Data Security */}
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Data Security & Protection
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">
                We implement appropriate technical and organizational measures to protect your 
                personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">Encryption</h4>
                  <p className="text-xs text-gray-600 mt-1">Data encrypted in transit and at rest</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Lock className="w-4 h-4 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">Access Control</h4>
                  <p className="text-xs text-gray-600 mt-1">Strict access controls and authentication</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Eye className="w-4 h-4 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm">Monitoring</h4>
                  <p className="text-xs text-gray-600 mt-1">Continuous security monitoring</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Your Rights */}
          <Card className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Your Rights & Choices
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">
                Depending on your location, you may have certain rights regarding your personal information:
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">GDPR Rights (EU)</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Right to access your data</li>
                    <li>• Right to rectification</li>
                    <li>• Right to erasure (&quot;right to be forgotten&quot;)</li>
                    <li>• Right to data portability</li>
                    <li>• Right to object to processing</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">CCPA Rights (California)</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Right to know what data is collected</li>
                    <li>• Right to delete personal information</li>
                    <li>• Right to opt-out of sale of data</li>
                    <li>• Right to non-discrimination</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Exercise Your Rights:</strong> To exercise any of these rights, 
                  please contact us at{' '}
                  <a 
                    href="mailto:info@waltz-ai.com"
                    className="text-blue-800 hover:text-primary-500 transition-colors"
                  >
                    info@waltz-ai.com
                  </a>
                  {' '}or use our data request form.
                </p>
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 bg-gray-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-gray-600 mb-4">
              If you have any questions about this Privacy Policy or our data practices, 
              please contact us:
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <strong>Email:</strong>{' '}
                <a 
                  href="mailto:info@waltz-ai.com"
                  className="text-gray-600 hover:text-primary-500 transition-colors"
                >
                  info@waltz-ai.com
                </a>
              </p>
              {/* <p><strong>Address:</strong> [Your Company Address]</p>
              <p><strong>Data Protection Officer:</strong> dpo@waltzai.com</p> */}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
} 