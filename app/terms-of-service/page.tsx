/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/jsx-curly-brace-presence */
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@/components/ui/Icon'
import { BackButton } from '@/components/ui/BackButton'

export default function TermsOfServicePage() {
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
            <span className="text-gray-900 font-medium">Terms of Service</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary-50 rounded-full flex items-center justify-center">
                <Icon name="shield" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-primary-500" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-h2 lg:text-h1 font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Terms of Service
            </h1>
            <p className="text-sm sm:text-regular text-gray-600 max-w-2xl mx-auto px-4">
              Effective Date: May 19, 2025
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-gray max-w-none">
            <p className="text-sm sm:text-regular text-gray-600 leading-relaxed mb-8 text-pretty">
              Waltz AI is a series of internet software service provided (hereinafter referred to as &quot;Waltz AI&quot;, &quot;Waltz&quot;, or &quot;we&quot;). Please read these Terms of Service (hereinafter referred to as &quot;Terms&quot;) carefully because it govern your access and use of Waltz AI as well as other services provided by Waltz (hereinafter referred to as &quot;Waltz Services&quot; or &quot;Services&quot;).
            </p>

            {/* Section 1: Agreement */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">1. Agreement to these Terms</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Prior to creating an account and using the Services, you (hereinafter referred to as &quot;you&quot; or &quot;User&quot;) must first agree to be bound by the Terms. Before accepting these Terms, please read its entire content carefully. If you are unable to understand accurately or do not agree with any content of the Terms, please do not access or use any Services provided by Waltz. Your actions such as confirming via a web page click, purchase, or use of the Services indicate that you have read and fully understood the content of the Terms and <Link href="/privacy-policy" className="text-primary-500 hover:text-primary-600 transition-colors">Privacy Policy</Link>. You have reached a mutual understanding with Waltz regarding the use or ordering of the respective products and/or services, and agree to accept and be bound by all the provisions of the Terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed font-medium text-pretty">
                    Please pay special attention to the provisions of the Terms regarding the rules for using AI functions, limiting/exempting Waltz&apos;s liability, restricting the rights of User, identification and handling of violations/breaches, and the selection of governing courts or law enforcement agencies. These provisions will be highlighted in bold to draw your attention.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You agree that Waltz may modify, amend or revise the Terms (&quot;Revised Terms&quot;) from time to time with or without notice. The Revised Terms will be announced on the website and will replace the original Terms of Service. Your continued access and use of Waltz AI will be deemed as your agreement to the Revised Terms. If you do not agree with all or part of the Revised Terms, you have the right to terminate the Terms of Service or make the modified, amended or revised content ineffective for you by ceasing to access Waltz AI, refusing to use the corresponding services, deleting your information and account on Waltz AI, etc.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">1.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If you register, log in, and use Waltz AI on behalf of a third party, you will be deemed to have obtained full authorization from the third party to bind it to the Terms as well as its amendment, modifications and supplements. In that case, &quot;you&quot;, &quot;your&quot; or &quot;User&quot; will refer to that third party.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Service Content */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">2. Service Content</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    The &quot;Waltz AI Services&quot; referred to in the Terms are the products and services provided to you on the Waltz AI website (i.e., the official <Link href="https://app.waltz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">website</Link>) including but not limited to all services provided through web pages, client applications, mobile apps, mini-programs, community services, etc., with the specific service being subject to what you use or subscribe to.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If you have not obtained Waltz AI Services through official channels of Waltz or through third parties authorized by Waltz, we cannot guarantee that the Services will function normally, and we do not assume any responsibility for losses caused by such acquisition methods and usage behaviors.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Depending on the actual needs of Waltz and other services provided by Waltz from time to time, Waltz may sign other agreements with you (&quot;Other Agreements&quot;). Also, even without signing Other Agreements, your use of specific services of Waltz will be deemed as your agreement to any requirements of Waltz regarding such services. In the event of a conflict between Other Agreements and the Terms, the Other Agreements shall prevail, but only to the extent of the conflict and the specific matters related to that agreement.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz reserves the right to modify or discontinue, temporarily or permanently, the Services (or any part thereof) with or without notice. You agree that Waltz will not be liable to you or any third party for any modification, suspension or discontinuance of the Services. We will not be liable if, for any reason, all or any part of the Services are unavailable at any time or for any period. From time to time, we may restrict access to some parts of the Services, or the entire Services, to users, including registered users. We reserve the right to disable any user name, password or other identifier, whether chosen by you or provided by us, at any time in our sole discretion for any or no reason, including if, in our opinion, you have violated any provision of these Terms of Use. The Services are accessible worldwide, but this does not mean all Services or service features are available in your country, or that User Contributions (as defined below) available via the Services are legal in your country. Waltz may block access to certain Services (or certain service features or content) in certain countries. It is your responsibility to make sure your use of the Services is legal in the country where you live. Services are not available in all languages. Services are available only to users who are 18 years or older. If you are younger than the required age for consent to use online services where you live, you shall not use the Services but we encourage you to invite a parent or guardian to open an account and help you access content that is appropriate for you. If you are below this age of consent to use online services, you must not access the Services. If we discover that you have created an account that violates these rules, we will terminate your account.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz reserves the right to change, suspend, or terminate part of the services at any time and reserves the right to adjust the types and forms of services provided by Waltz AI according to actual situations at any time. <strong>Waltz is not liable for any losses caused to you due to adjustments to any services provided by Waltz AI. Waltz has the right to charge for any service content at an appropriate time.</strong> Before making the aforementioned adjustments, Waltz will notify you by site notification, email, or official website announcement, etc., and give you a reasonable period to complete data download and backup.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">2.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Before using Waltz AI Services, you should read and understand the description of the corresponding services on the official website of Waltz, especially the limitations on, various levels of paid services in terms of functionality and service standards and terms for subscription thereof. Waltz is not responsible for any losses caused by your failure to fully understand the above descriptions and limitations.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: Account Registration */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">3. Account Registration</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    <strong>To access and use Waltz, you must register a Waltz account.</strong> When registering an account, you need to provide true and accurate information (such as a mobile phone number for real-name authentication, social platform ID, corporate email address). If your information changes, please update it in your account in a timely manner. You are responsible for (a) the confidentiality of your account and the security of any passwords, authentication keys, or security credentials used to enable access to the services, and (b) all activities under your account, whether they are your activities or those of your end-users. If there is any unauthorized or abusive behavior under your account or any security incident related to the services, please notify us immediately. You acknowledge and agree that we are not responsible for any unauthorized or abusive behavior in your account unless it is caused by our breach of the Terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz and you shall comply with relevant laws and regulations for real-name authentication. For using Waltz AI Services, Waltz may require you to log in using an email address. Only after completing the corresponding identity authentication and qualification verification can you subscribe to and use the Services. You acknowledge and agree that Waltz is entitled to independently or through a third party verify the authenticity, accuracy, and validity of the information you provide for real-name authentication. In the event of any account information breaching the Terms, Waltz reserves the right to take measures including but not limited to denial of approval, blocking, or deletion. You are aware and agree that failure to complete real-name authentication in accordance with relevant laws and Waltz&apos;s stipulations may impact your access to or use of the Services.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You declare and warrant that all information provided to Waltz is truthful, accurate, valid, and current, and you shall bear all legal consequences for any inaccuracies. Despite the above, to the maximum extent permitted by applicable laws and regulations, Waltz is not obligated to bear any responsibility for any User&apos;s registration data, including but not limited to verifying the authenticity, accuracy, completeness, suitability, or current status of any registration information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz recommends that you protect your registration email, mobile number, password, and username, as correct input of these details is essential for accessing Waltz AI and utilizing its Services. Should you detect any unauthorized use of your account or suspect potential unauthorized access to your private content, you should promptly change your password and notify us.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    As a corporate/organizational User, upon logging into the Waltz AI, you may establish your corporate or organization. You may invite members to join Waltz AI and become your end-users via mobile number, email, invitation code, invitation link, invitation QR code, or other methods as provided by Waltz AI.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    By accepting an invitation to become an end-user of a corporate/organizational User, you will have access to Services provided to that corporate/organizational User, contingent on the actual functionalities offered by us and the service activation status of the corporate/organizational User. Your enterprise/organization and its administrators may manage your membership and associated rights based on management needs, including but not limited to joining, removal, and modification of permissions and service content restrictions. You ensure that your use of the Services adheres to the service specifications and the authorization scope and standards of the corporate/organization.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">3.7</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You understand and warrant that your account settings will not contravene applicable laws and regulations, or Waltz AI&apos;s rules, including ensuring that your account name, avatar, and other registration data are free from illegal or inappropriate content. Throughout the registration and use of your account, you must abide by relevant laws and regulations and refrain from any actions that could harm national interests, infringe upon the rights of other citizens, or violate social morals. Waltz reserves the right to review the registration you submit, and may not accept your registration in our sole discretion.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Prohibited Uses */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">4. Prohibited Uses</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You hereby agree not to use the Services for any purposes that are unlawful or prohibited by these Terms of Use, or any other purpose not reasonably intended by Waltz. Solely as an example, without limitation you agree not to use the Services:
                  </p>
                  
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.1</h4>
                      <p className="text-pretty">In a way that violates any applicable local, state, national or international law or regulation.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.2</h4>
                      <p className="text-pretty">To (or attempting to) abuse, harm, harass, threaten, impersonate or intimidate any person.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.3</h4>
                      <p className="text-pretty">To send, knowingly receive, upload, post, download, use or re-use any material or content that (i) contain any material which is unlawful, defamatory, obscene, indecent, abusive, offensive, harassing, violent, hateful, inflammatory or otherwise objectionable; (ii) promote sexually explicit or pornographic material, violence, or discrimination based on race, sex, religion, nationality, disability, sexual orientation or age; (iii) infringe any patent, trademark, trade secret, copyright or other intellectual property or other rights of any person or entity; (iv) violate the legal rights (including the rights of publicity and privacy) of others or contain any material that could give rise to any civil or criminal liability under applicable laws or regulations or otherwise may be in conflict with these Terms of Use; (v) be likely to deceive any person; (vi) promote any illegal activity, or advocate, promote or assist any unlawful act; (vii) cause annoyance, inconvenience or needless anxiety or be likely to upset, embarrass, alarm or annoy any other person; (viii) impersonate any person, or misrepresent your identity or affiliation with any person or organization; (ix) involve commercial activities or sales, such as contests, sweepstakes and other sales promotions, barter or advertising; or (x) give the impression that they emanate from or are endorsed by Waltz or any other person or entity, if this is not the case.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.4</h4>
                      <p className="text-pretty">To transmit, or procure the sending of any advertising or promotional material, including any &quot;junk mail,&quot; &quot;chain letter,&quot; &quot;spam,&quot; or any other similar solicitation; harvest or collect email addresses or other contact information of other users from the Services by electronic or other means for the purposes of sending unsolicited emails or other unsolicited communications.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.5</h4>
                      <p className="text-pretty">To impersonate or attempt to impersonate Waltz, a Waltz employee, another user or any other person or entity (including, without limitation, by using e-mail addresses or screen names associated with any of the foregoing) or otherwise misrepresent your affiliation with a person or entity.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.6</h4>
                      <p className="text-pretty">To create multiple accounts for the purpose of liking (i.e., giving &quot;likes&quot; votes) for or against user&apos;s projects, to artificially inflate or alter &quot;likes&quot;, comments, etc. or giving or receiving money or other compensation in exchange for &quot;likes&quot;, or for participating in any other organized effort that in any way artificially alters the results of the Services.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.1.7</h4>
                      <p className="text-pretty">To engage in any other conduct that restricts or inhibits anyone&apos;s use or enjoyment of the Services, or which, as determined by us, may harm Waltz or users of the Services, or expose them to liability.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Additionally, you agree not to:
                  </p>
                  
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.1</h4>
                      <p className="text-pretty">Bypass any measures we may use to prevent or restrict access to the Services.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.2</h4>
                      <p className="text-pretty">Use the Services in any manner that could disable, overburden, damage, or impair the Services or interfere with any other party&apos;s use of the Site, including their ability to engage in real time activities through the Site.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.3</h4>
                      <p className="text-pretty">Use any robot, spider or other automatic device, process or means to access the Services for any purpose, including monitoring or copying any of the material on the Services.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.4</h4>
                      <p className="text-pretty">Use any manual process to monitor or copy any of the material on the Services, or for any other purpose not expressly authorized in these Terms of Use, without our prior written consent.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.5</h4>
                      <p className="text-pretty">Use any device, software or routine that interferes with the proper working of the Services.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.6</h4>
                      <p className="text-pretty">Introduce any viruses, trojan horses, worms, logic bombs or other material which is malicious or technologically harmful.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.7</h4>
                      <p className="text-pretty">Obtain or attempt to obtain or otherwise obtain any materials or information through any means not intentionally made available or provided for through the Service.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.8</h4>
                      <p className="text-pretty">Attempt to gain unauthorized access to, interfere with, damage or disrupt any parts of the Services, the server on which the Services are stored, any server, computer or database connected to the Services or to private accounts of other users.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.9</h4>
                      <p className="text-pretty">Attack the Services via a denial-of-service attack or a distributed denial-of-service attack.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">4.2.10</h4>
                      <p className="text-pretty">Otherwise attempt to interfere with the proper working of the Services.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz shall have the right to remove any content that violates the Terms of Use or is otherwise objectionable. If you suspect there has been a breach of these Terms of Use (other than relating to copyright infringement notices), please contact us.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You represent and warrant that the content you upload or store in Waltz AI does not violate the Terms and complies with applicable laws and regulations. You are responsible for the legality, accuracy, completeness, and reliability of the content you upload or store.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You shall not use Waltz to upload, store, share, send, or disseminate any sensitive information or information that violates applicable laws and regulations. If your behavior does not comply with the Terms and applicable laws, regulations, and policies, Waltz reserves the right to independently decide and immediately suspend or terminate your service account. You shall bear all legal responsibilities for your actions, and Waltz assumes no liability.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You shall not produce, copy, post, publish, transmit, disseminate, or store content that infringes on the rights of others, including the right to reputation, right to portrait, intellectual property rights and related rights and interests, trade secrets, or other legal rights.  
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.7</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You shall not compromise the privacy of others, including collecting, inferring, generating, copying, posting, publishing, transmitting, or disseminating others&apos;personal data without complying with applicable laws and regulations.  
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">4.8</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You are responsible for all activities conducted through your use of Waltz AI and all activities occurring under your account (whether conducted by you or someone you authorize). You shall not use Waltz AI to engage in activities that violate laws and regulations, the Terms, compromise network security, endanger computer system security, damage the integrity of Waltz AI products, or other activities that infringe upon the interests of Waltz or any third party. <strong>If you engage in the aforementioned behaviors, Waltz has the right to suspend or terminate your account and refuse your current and future use of all or part of Waltz AI&apos;s functions. You shall bear all losses caused to Waltz or any third party and all legal liabilities arising therefrom.</strong>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Rules for Using AI Features */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">5. Rules for Using AI Features</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">5.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">No Performance or Uptime Warranties</p>
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.1.1</h4>
                      <p className="text-pretty">Notwithstanding anything to the contrary in the Terms, this Service is provided on an &quot;as-is&quot; and &quot;as available&quot; basis with respect to its performance, speed, functionality, support and availability. Waltz and its suppliers, and licensors expressly disclaim, express or implied, any warranty, support, maintenance, storage, service-level agreement or indemnity obligation of any kind.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.1.2</h4>
                      <p className="text-pretty">The &quot;Waltz AI Features&quot; include the service as: &quot;Text to UI Generation&quot;. The &quot;Text to UI Generation&quot; service generates design drafts within the Waltz AI based on keywords you input, which comply with specific design specifications. The content of the Waltz AI Features will continue to update and upgrade. Please pay attention to the updates and version used, and the Waltz AI official website.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">5.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Usage Standards</p>
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.1</h4>
                      <p className="text-pretty">You must use the Waltz AI Features in a manner that: (i) does not infringe upon the legal rights of others, including but not limited to copyright, patent rights, trademark rights, rights of publicity, rights of reputation, and other rights and interests, (ii) complies with all applicable laws and regulations, and (iii) is not in breach of the Terms or Other Agreements. <strong>You acknowledge and guarantee that if the use of the Waltz AI Features in a rights dispute or infringes upon any third party&apos;s legal rights, you shall bear all legal responsibilities and indemnify Waltz against any loss.</strong></p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.2</h4>
                      <p className="text-pretty">Input and Output. You may provide keywords, instructions or other content to Waltz AI Features (&quot;Input&quot;), and receive content generated and returned by Waltz AI Features based on the Input (&quot;Output&quot;). You are solely responsible for the Input and Output, including that your creation or use of them comply with applicable laws and regulations, and has been fully, necessarily, effectively and legitimately authorized.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.3</h4>
                      <p className="text-pretty">Usage Restrictions. You will not, and will not permit a third party to use Waltz AI Features for the following:</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.4</h4>
                      <p>Uploading, inputting, generating, or distributing content that is illegal, non-compliant, or harmful, including but not limited to content related to illegal activities, violence, hate speech, or pornography;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.5</h4>
                      <p className="text-pretty">Repurposing or distributing output from our services to harm others, including but not limited to actions such as defrauding, scamming, spamming, misleading, bullying, harassing, defaming, discriminating based on protected attributes, sexualizing children, or promoting violence, hatred, or the suffering of others;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.6</h4>
                      <p className="text-pretty">Generating content with the intend to misinform, misrepresent or mislead;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.7</h4>
                      <p className="text-pretty">Engaging in any activity that infringes upon the rights of others, including but not limited to intellectual property rights, privacy rights, or any other legal rights;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.8</h4>
                      <p className="text-pretty">Representing that Output was human-generated when it was not;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.9</h4>
                      <p className="text-pretty">Using Output to train or develop artificial intelligence or machine learning systems that compete with Waltz.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.10</h4>
                      <p className="text-pretty">When using the Waltz AI Features, you must adhere to the following:</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.11</h4>
                      <p className="text-pretty">You shall not attempt to extract the source code or underlying components of the Waltz AI Features&apos; model, algorithm, and system through reverse engineering, decompilation, disassembly, or similar means;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.12</h4>
                      <p className="text-pretty">You shall not alter, conceal, or remove any notices regarding copyright, patent, trademark, or ownership notices included in the Output;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.13</h4>
                      <p className="text-pretty">You shall not interfere in any way with the normal operation of any function of the Waltz AI Features;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.14</h4>
                      <p className="text-pretty">You shall not circumvent the content protection mechanisms or data information security safeguards of the Waltz AI Features.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.15</h4>
                      <p className="text-pretty">Without the written permission of Waltz, you shall not, nor shall you allow, assist, or authorize any third party to engage in the following actions with respect to the information content within Waltz AI Features:</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.16</h4>
                      <p className="text-pretty">Using the information and content within Waltz AI Features(excluding the Input and the Output) for commercial purposes including, but not limited to, advertising, marketing, and promotion;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.17</h4>
                      <p className="text-pretty">Unauthorized using, editing and display of the information and content within Waltz AI Features on channels other than the source page of the Waltz AI Features;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.18</h4>
                      <p className="text-pretty">Directly or indirectly unauthorized obtaining the information and content within Waltz AI Features by means including, but not limited to, illegal capturing, hotlinking, redundant theft, simulated downloading, deep linking, fraudulent registration, etc.;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.2.19</h4>
                      <p className="text-pretty">Other illegal or unauthorized acquisition or use of the information content within Waltz AI Features.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">5.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Personal Data and Privacy Protection</p>
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.3.1</h4>
                      <p className="text-pretty">Waltz respects and protects your personal data and privacy rights. 
                        When you use the Waltz AI Features, for detailed rules on the processing of personal data, please refer to the <Link href="/privacy-policy" className="text-primary-500 hover:text-primary-600 transition-colors">Privacy Policy</Link>.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.3.2</h4>
                      <p className="text-pretty">While we encourage you not to input personal data into Waltz AI Features, if you use Waltz AI Features to process personal data, you must comply with all applicable data privacy laws and regulations, including providing privacy notices and obtaining prior consent, where required.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">5.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Disclaimer</p>
                  <div className="space-y-2 pl-6 mt-2 text-sm sm:text-regular text-gray-600">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.1</h4>
                      <p className="text-pretty">The limitations, exclusions and disclaimers in this section and elsewhere in the Terms apply to the maximum extent permitted by applicable laws.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.2</h4>
                      <p className="text-pretty">You acknowledge and confirm that the Output generated by the Waltz AI Features is for reference only, does not constitute any advice or commitment, and does not represent the attitude or viewpoint of Waltz. Waltz makes no guarantees regarding the accuracy, completeness, or functionality of the Output and shall not be liable for any damages or legal responsibilities arising from your use of the Services.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.3</h4>
                      <p className="text-pretty">You acknowledge and confirm that, though we will make efforts to provide you with high-quality Services in accordance with the requirements of laws and regulations and existing industry standards, and constantly working to improve our Services to make them more accurate, reliable, safe, and beneficial. Due to various reasons including but not limited to technical limitations, limited collection of your Input, and the ambiguity of Input may leads to ineffective recognition, the following situations may inevitably occur:</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.4</h4>
                      <p className="text-pretty">The Output does not match the Input, is inaccurate, incomplete, or fails to meet your requirements;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.5</h4>
                      <p className="text-pretty">The Output has flaws that are unavoidable and irreparable;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.6</h4>
                      <p className="text-pretty">The Output does not meet timeliness requirements;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.7</h4>
                      <p className="text-pretty">The inability to recognize the content of your Input;</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.8</h4>
                      <p className="text-pretty">You should not rely on Output as a sole source of truth or factual information, or as a substitute for professional advice. You have the obligation to independently evaluate the Output and determine if they are appropriate for your use case. You agree not to hold Waltz liable for any losses caused by or relating to your decision to use the Creative AI Features, including not seeking compensation or refunds due to the generated results not meeting your expectations and/or usage requirements.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.9</h4>
                      <p className="text-pretty">You will indemnify and hold harmless us, our affiliates, and our personnel, from and against any costs, losses, liabilities, and expenses (including attorneys&apos; fees) from third party claims arising out of or relating to your use of Waltz AI Features, including the Input and Output, or any violation of the Terms.</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.10</h4>
                      <p className="text-pretty">The training data for Waltz AI is sourced within the scope permitted by laws and regulations, including but not limited to information from the public internet, with all data subjected to continuous automatic and manual filtering for toxic or inappropriate content. Despite our efforts, it is possible that some Output may still be inappropriate or prone to misunderstandings. <strong>In the event that you publicly disseminating Output that is sensitive, irrational, or likely to cause misunderstandings, you acknowledge and agree that any disputes, infringements, or losses caused thereby or in connection with shall be borne by you. Waltz assumes no responsibility and will not bear any legal liability. Should any legal accountability arise, you will bear full responsibility.</strong></p>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">5.4.11</h4>
                      <p className="text-pretty">You acknowledge and confirm that the Waltz AI Feature is currently in the testing phase and may contain flaws or defects. If you have any doubts about the Services, or if you encounter any problems while using this service, please provide feedback to Waltz at any time via <a href="mailto:info@waltz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">info@waltz-ai.com</a>. Waltz highly values your feedback and address it promptly and effectively.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Content and Intellectual Property Rights */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">6. Content and Intellectual Property Rights</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    The ownership of the intellectual property rights regarding the content you submit to Waltz AI (<strong>"User Content"</strong>) remains with you.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You represent and warrant that you own all rights, title, and interest in and to your User Content, or that you have otherwise secured all necessary rights in your User Content as may be necessary to permit the access, use and distribution thereof as contemplated by these terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You grant Waltz a perpetual, royalty-free, sub-licensable and worldwide license to display, host, copy, store, and use your User Content solely to the extent necessary to provide the Services to you. To the extent you share your User Content with others in Waltz AI, you grant Waltz a perpetual, royalty-free, sub-licensable and worldwide license to display, host, copy, store and use your User Content to the extent necessary to continue to make the Services available to you and others you shared your User Content with.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You understand that Waltz is not responsible in any way for any content you provide and is under no obligation to pre-screen such content. However, Waltz reserves the right to determine at any time whether the content you provide complies with relevant legal provisions or the terms of the Terms and may at any time pre-screen, transfer, refuse, modify, and/or delete the content you upload without prior notice to you. If your use of the Service involves or is suspected of violating applicable laws and regulations or infringing on the lawful rights and interests of any third party, Waltz has the right to directly remove such information that violates regulations and may suspend or terminate the service to you.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Ownership of Input and Output. As between you and Waltz, and to the extent permitted by applicable laws and regulations, you (a) retain your ownership rights in Input without prejudice to provisions of the Terms, and (b) own the Output. We hereby assign to you all our right, title, and interest, if any, in and to Output.</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Similarity of Output. Notwithstanding the foregoing, nothing herein prevents Waltz or the Waltz AI Features from providing any Output to a third party that are the same as, or similar to, your Output. You hereby agree that such third party is free to use and exploit such Output without restriction from or obligation to you, and the above assignment does not extend to any third party Output.</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.7</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">Opt Out for Model Training. Notwithstanding anything to the contrary in the Terms, you acknowledge that, the Input and Output, and your interactions with Waltz AI Features may be used to train, enhance, evolve and improve the machine learning models and artificial models, algorithms and related technology, products and services (collectively, <strong>"Model Training"</strong>). As such, you hereby grant to Waltz a non-exclusive, worldwide, royalty-free, transferable, sub-licensable right and license to use any Input and Output made available by you or otherwise generated in connection with your use of the Waltz AI Features at any point, in accordance with the purposes described above. If you do not want us to use your Input and Output to train Waltz or third-party models, you have the right to opt out at any time by sending an email to <a href="mailto:info@waltz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">info@waltz-ai.com</a>. Once your opt-out is effective, we will no longer use the Input and Output for Model Training that is based on your previous authorization.</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.8</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    All ownership and intellectual property rights related to Waltz AI Services (including but not limited to software, source code, object code, documentation, interface design, layout framework, content, data, inventions, ideas in and to Waltz AI Services; designs, templates and all Output by Waltz AI Features services; and any software and materials provided by Waltz AI Features for maintenance and technical support) are owned by Waltz. You acknowledge and agree to respect and not infringe in any way the ownership and intellectual property rights that Waltz holds in Waltz AI. Without the written permission of Waltz, you may not use, copy, reproduce, revise, transfer, license, or provide others with the use of the aforementioned intellectual achievements, or any part of the code and design. Should you do so, you shall bear the corresponding legal responsibilities, and Waltz reserves the right to terminate the service and not refund any fees.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">6.9</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    For corporate/organizational Users, you agree and acknowledge that we are authorized by you to may use the corporate/organizational User&apos;s name, trade name, trademark, and other information or identifiers on our website, in events we organize, or in other promotional activities to promote our Services.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 7: Privacy */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">7. Privacy</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">7.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    As a corporate/organizational User, if you use this Services to process personal data, you acknowledge that Waltz is processing personal data of end-users on your behalf (the <strong>"Processor"</strong>) and you determine the means and purposes of the processing (the <strong>"Controller"</strong>). You represent that you comply at all times with any applicable data privacy laws and regulations, including but not limited to a have a valid lawful basis for processing such data, such as obtaining prior consent from the end-users.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">7.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Protecting Personal Data is a basic principle of Waltz. Waltz will strictly process personal data in accordance with the <Link href="/privacy-policy" className="text-primary-500 hover:text-primary-600 transition-colors">Waltz AI Privacy Policy</Link>. To this end, you need to ensure that the “Waltz AI Privacy Policy” is fully informed to related individuals. If the data you provide contains personal data, it will be deemed that you have fully fulfilled this obligation.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8: Data and Information Security */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Security and Data Protection</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">8.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    We share the responsibility of maintaining the security of your account with you. We strive to protect the security of your account on the server side with current technological capabilities and continuously update our technical measures. However, the internet is not an absolutely secure environment, and we especially remind you to properly safeguard your account and password, and to avoid harmful actions to account security such as unauthorized lending or even selling of your account. Additionally, Waltz recommends that you set your account password using a complex combination of characters. <strong>Please understand that Waltz is not liable for any loss that is not caused by Waltz, including but not limited to unauthorized access, disclosure, damage, or destruction of data due to your own actions that contravene relevant laws, regulations, and the provisions of the Terms.</strong>
                    </p>
                  </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">8.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz will take reasonable technical measures and other necessary measures to strive to protect your data and information security in accordance with the provisions of laws, regulations, and mandatory requirements of applicable standards. However, internet data transmission, storage, and conversion may involve certain unknown and uncertain data security risks, which could lead to consequences including but not limited to data loss, leakage, damage, and inability to read or extract. You acknowledge that you are fully aware of and agree to accept such risks and consequences associated with the internet and have taken appropriate measures (such as data backups) to minimize losses in the event such risks materialize.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">8.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You acknowledge and agree that the Waltz service is based on SaaS services provided by third-party cloud services providers. Given the special nature of network services (including but not limited to issues with the stability of cloud servers, communication infrastructure failures, cyber-attacks, government regulation, and other circumstances beyond our control), the services we provide may be interrupted, fail to transmit information in a timely manner, or fail to meet your requirements. <strong>Please be aware and understand that such situations will not be considered a breach of the Terms, but we will endeavor to notify you as soon as possible through website announcements, system notifications, text messages, or other reasonable means.</strong>
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">8.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You may independently delete, modify, and perform other operations on the data you upload and store in Waltz. You should exercise caution in performing operations such as data deletion and modification. Unless otherwise provided by the applicable laws, the "Waltz AI Privacy Policy" when the service is terminated in advance (including account cancellation or other reasons leading to early termination), except as explicitly stipulated by laws and regulations, required by competent authorities, or otherwise agreed upon by both parties, Waltz will only continue to store your data (if any) for a certain buffer period (based on the time limit specified in the applicable proprietary agreement, product documentation, service description, etc., for the Services you subscribed to). After the buffer period expires, Waltz will delete all User data, including all cached or backup copies, and will no longer retain any of your data.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">8.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Once User data is deleted, it cannot be recovered; you shall bear the consequences and responsibilities arising from the deletion of the data. You understand and agree that after the termination of the Service and when the agreed buffer period has expired, Waltz has no obligation to continue to retain, export, or return any User data.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 9: Disclaimer of Liability */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disclaimer of Liability</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You acknowledge and agree that Waltz shall not be liable to you under any of the following circumstances:
                  </p>
                  <div className="space-y-4 mt-4 pl-6">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.1.1</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Waltz shall not bear any legal responsibility for the leakage, loss or disclosure of data, materials, commands, passwords, or any leakage of personal data that is not caused by Waltz, including but not limited to improper maintenance or confidentiality by you, resulting in loss or leakage of data, information, passwords, etc.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.1.2</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Waltz shall not be liable for any legal responsibility for service interruptions, halts, delays, usage restrictions, abnormal usage, inability to use, or temporary website closures caused by force majeure, hacker attacks, computer virus intrusion, reasons attributable to network operators, government regulation, or any other reasons beyond the reasonable control of Waltz.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.1.3</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You shall be responsible for the legality of the files, data inputted, and the method of obtaining files, data, and content uploaded or stored through Waltz. You shall bear all legal responsibilities for disputes arising from the aforementioned files, data, and content, and Waltz shall not bear any legal responsibility.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.1.4</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Waltz AI services may include third-party software, products, services (&quot;Third Party Services&quot;), and our Output may include outputs from these services (&quot;Third Party Outputs&quot;). Third Party Services and Third Party Outputs are subject to their own terms and conditions. We are not responsible for Third Party Services or Third Party Outputs, including but not limited to their suitability for commercial use, potential intellectual property infringement risks, software bugs, or the protection of proprietary information.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.1.5</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        In the event of a system malfunction affecting the normal operation of any Waltz&apos; function, Waltz commits to addressing and rectifying the issue promptly. However, Waltz shall not be responsible for any disputes or losses incurred by the User as a result, nor shall it bear any legal liability.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If you violate the Terms during use, Waltz will suspend your service access rights, and you shall bear the consequences arising therefrom. Furthermore, if your violation of the specifications results in any third-party losses or claims, you shall bear sole responsibility, and Waltz shall not bear any legal liability.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    The internet is an open platform, and if you upload and disseminate content such as images and text online, it may be copied, reproduced, altered, or used for other illegal purposes by other organizations or individuals. You should be fully aware of the existence of such risks. You agree that you will bear all risks and consequences associated with the use of Waltz services, and Waltz shall not bear any responsibility.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You understand and acknowledge that due to technical limitations, Waltz cannot guarantee that its Services will be flawless. However, we promise to continuously improve the quality and level of service to provide you with better service. Accordingly, you agree that if the Services provided by Waltz have flaws that are unavoidable at the current level of industry technology, such flaws shall not be considered a breach of contract, and Waltz shall not bear any responsibility to you.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    We cannot ensure that your use of the software, the information, and content you post are appropriate or feasible in other countries or regions. When you use this software and related Services in other jurisdictions, you should ensure compliance with local laws and regulations, and we shall not bear any responsibility for this.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If we discover, or learn through third-party reports or complaints, that the content you have posted exists or is suspected of violating applicable laws and regulations or the rules of this software, we reserve the right to take all necessary measures immediately without notice based on reasonable judgment (including but not limited to immediately deleting the relevant content you have posted, freezing or banning accounts, reporting to public security authorities, etc.) or to cooperate with competent cyber authorities, prosecutorial and judicial organs, and other state organs in enforcing the law on your account to mitigate or eliminate the impact of your actions.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">9.7</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed font-semibold text-pretty">
                    Service Modification/Suspension/Termination
                  </p>
                  <div className="space-y-4 mt-4">
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.1</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You may cancel your account and cease using Waltz AI Services at any time. The method for account cancellation shall follow the guidelines provided on the official website of Waltz. You declare and warrant that prior to voluntarily cancelling your account, you have downloaded and backed up all data you have uploaded and stored on Waltz. Following a grace period after you voluntarily cancel your account, Waltz AI shall have no legal or contractual obligation to retain any of your data.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.2</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You understand and agree that Waltz AI Services may be temporarily suspended or service features adjusted due to system maintenance or upgrades. Waltz will endeavor to provide advance notice on the website whenever possible to facilitate your commercial arrangements, striving to minimize the actual impact on you, but shall not incur any legal liability for such suspensions or adjustments.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.3</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Waltz may directly terminate or suspend your use of all or part of the account and/or the Services under any of the following circumstances:
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.4</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        The information you provide is not truthful, or you violate the rules regarding the provision of other Users&apos; personal data;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.5</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You violate laws and regulations, the Terms, or Other Agreements with Waltz;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.6</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You request the cancellation or termination of your account;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.7</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You use Waltz AI products for commercial purposes or any other profit-making purposes without the consent of Waltz;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.8</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Your access to or use of Waltz may pose a security risk to Waltz AI Services, Waltz, or third parties;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.9</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Compliance with court subpoenas, legal orders, or adherence to legal procedures is required;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.10</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Pursuant to the requirements of relevant laws, regulations, or government agencies;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.11</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Due to force majeure such as natural disasters, war, etc.;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.12</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        The Terms is changed or modified, and you do not agree to the Agreement as changed or modified.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.13</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        You understand and acknowledge that due to technical upgrades, service system enhancements, or adjustments in business strategy, or to comply with significant changes in applicable technology, legal regulations, and policies, Waltz does not guarantee the permanent provision of certain services, or the form, specifications, or other aspects of the services provided may change. Before terminating such services or making such changes, Waltz will make the greatest effort and provide advance notice through website announcements, in-site messages, emails, or text messages in one or multiple ways. If such services are to be terminated, Waltz will make a reasonable effort to provide you with adequate time to properly handle subsequent matters.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900">9.7.14</h4>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        Once your account is terminated, you will no longer be able to use the Services normally. In addition, you may choose to delete all information and content under your account before the termination of the account.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 10 */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Amendments and Modifications to the Terms of Service</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">10.1</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      Waltz reserves the right to perfect and modify this Agreement from time to time in accordance with the development of the internet and changes in the relevant laws and regulations. Waltz retains the right to modify the Terms at any time and will publish the amended Terms of Service on the official website of Waltz AI. You have an obligation to timely review updates on the official website, and such publication shall be reasonably considered as effective notice to you. When using the Services of Waltz, it is necessary for you to carefully read and reconfirm the latest "Terms of Service". Upon your confirmation and agreement, in the event of a related dispute, the most recent Terms of Service shall prevail.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">10.2</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      If you do not agree to the modifications made to the Terms by Waltz, you should immediately cease using the Waltz AI Services. If you continue to use the Waltz AI Services, it will be deemed as your acceptance of our modifications to the Terms.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Special Agreement for Minors</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">11.1</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      The Waltz AI Services are primarily targeted at adults. By accessing the Services, You must be at least 16 years old or the minimum age required in your country (hereinafter referred to as &quot;Age of Majority&quot;) to consent to use the Terms. If you are a minor under the Age of Majority, please ensure that your guardian has carefully read, understood, and accepted the Terms. You may use the Waltz AI Services or provide information to Waltz only with the consent of your guardian.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">11.2</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      If your guardian does not agree to your use of the Waltz AI Services or to provide us with information in accordance with the Terms, please immediately cease using our Services and notify us promptly so that we can take appropriate measures.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">11.3</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      You represent and warrant that you possess the legal right, capacity and ability to using these Services and agree to the Terms. If you violate the above warranty and purchase or use the services of Waltz AI, Waltz shall not bear any legal liability, including but not limited to the return of the payment. Any losses incurred shall be borne by you or your guardian.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Applicable Law and Dispute Resolution</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">12.1</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      All matters relating to the Services and these Terms of Use, and any dispute or claim arising therefrom or related thereto (in each case, including non-contractual disputes or claims), shall be governed by and construed in accordance with the internal laws of the State of New York without giving effect to any choice or conflict of law provision or rule (whether of the State of New York or any other jurisdiction). Subject to Section 15, any legal suit, action or proceeding arising out of, or related to, these Terms of Use or the Services shall be instituted exclusively in the Southern District of New York or the courts of the State of New York, in each case located in the County of New York, although we retain the right to bring any suit, action or proceeding against you for breach of these Terms of Use in your country of residence or any other relevant country. You waive any and all objections to the exercise of jurisdiction over you by such courts and to venue in such courts.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">12.2</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      In the interest of resolving disputes between you and Waltz in the most expedient and cost effective manner, you and Waltz agree that any dispute arising out of or in any way related to these Terms of Use, your use of the Site or the Services or the purchase, receipt, order or use any of any course will be resolved by binding arbitration. Arbitration is less formal than a lawsuit in court. Arbitration uses a neutral arbitrator instead of a judge or jury, and arbitrators can award the same damages and relief that a court can award. <strong>YOU UNDERSTAND AND AGREE THAT BY ENTERING INTO THESE TERMS YOU ARE WAIVING THE RIGHT TO A TRIAL BY JURY OR TO PARTICIPATE IN A CLASS ACTION.</strong>
                    </p>
                    <div className="space-y-4 mt-4 pl-6">
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Exceptions.</strong> Despite the provisions of the Section entitled &quot;Generally&quot; directly above, nothing in these Terms of Use will be deemed to waive, preclude, or otherwise limit the right of either party to: (a) pursue an enforcement action through the applicable federal, state, or local agency if that action is available; (b) seek injunctive relief in a court of law; or (c) to file suit in a court of law to address an intellectual property infringement claim.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Arbitrator.</strong> Any arbitration between you and Waltz will be governed by the Federal Arbitration Act, and governed by the Commercial Dispute Resolution Procedures and the Supplementary Procedures for Consumer Related Disputes (collectively, &quot;AAA Rules&quot;) of the American Arbitration Association (&quot;AAA&quot;), as modified by these Terms of Use, and will be administered by the AAA. The AAA Rules and filing forms are available online at www.adr.org, by calling the AAA at 1-800-778-7879. The arbitrator has exclusive authority to resolve any dispute relating to the interpretation, applicability, or enforceability of this binding arbitration agreement.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Notice; Process.</strong> A party who intends to seek arbitration must first send a written notice of the dispute to the other party by U.S. Mail or electronic mail (&quot;Notice&quot;). The Notice must: (a) describe the nature and basis of the claim or dispute; and (b) set forth the specific relief sought (&quot;Demand&quot;). The parties will make good faith efforts to resolve the claim directly, but if the parties do not reach an agreement to do so within 30 days after the Notice is received, you or Waltz may commence an arbitration proceeding. During the arbitration, the amount of any settlement offer made by you or Waltz must not be disclosed to the arbitrator until after the arbitrator makes a final decision and award, if any.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Fees.</strong> If you commence arbitration in accordance with these Terms of Use, Waltz will reimburse you for your payment of the filing fee, unless your claim is for more than $15,000 or as set forth below, in which case the payment of any fees will be decided by the AAA Rules. Any arbitration hearing will take place at a location to be agreed upon in New York, New York. If the arbitrator finds that either the substance of your claim or the relief sought in the Demand is frivolous or brought for an improper purpose (as measured by the standards set forth in Federal Rule of Civil Procedure 11(b)), then the payment of all fees will be governed by the AAA Rules. In that case, you agree to reimburse Waltz for all monies previously disbursed by it that are otherwise your obligation to pay under the AAA Rules. Regardless of the manner in which the arbitration is conducted, the arbitrator must issue a reasoned written decision sufficient to explain the essential findings and conclusions on which the decision and award, if any, are based. The arbitrator may make rulings and resolve disputes as to the payment and reimbursement of fees or expenses at any time during the proceeding and upon request from either party made within 14 days of the arbitrator&apos;s ruling on the merits.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>No Class Actions.</strong> YOU AND WALTZ AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR REPRESENTATIVE PROCEEDING. Further, unless both you and Waltz agree otherwise, the arbitrator may not consolidate more than one person&apos;s claims, and may not otherwise preside over any form of a representative or class proceeding.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Modifications to this Arbitration Provision.</strong> If Waltz makes any future change to this arbitration provision, other than a change to Waltz address for notice, you may reject the change by sending us written notice within 30 days of the change to Waltz address for notice, in which case this arbitration provision, as in effect immediately prior to the changes you rejected, will continue to govern any disputes between you and Waltz.
                        </p>
                      </div>
                      <div>
                        <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                          <strong>Enforceability.</strong> If the Section entitled &quot;No Class Actions&quot; is found to be unenforceable or if the entirety of this Section is found to be unenforceable, then the entirety of this Section will be null and void and, in that case, both you and Waltz agree that the exclusive jurisdiction and venue described directly below will govern any action arising out of or related to these Terms of Use or your use of or access of the Site, the Services or the purchase, receipt, order of a course.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">12.3</h3>
                    <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                      If a User engages in any illegal or infringing activities through the use of this Service, the User shall assume full responsibility, and Waltz shall not bear any legal liability. If such actions cause any loss to Waltz or any third party, the User shall be responsible for full compensation.
                    </p>
                  </div>
                </div>
              </section>

            {/* Section 11 */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-4">11. Special Agreement for Minors</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">11.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    The Waltz AI Services are primarily targeted at adults. By accessing the Services, You must be at least 16 years old or the minimum age required in your country (hereinafter referred to as <strong>&quot;Age of Majority&quot;</strong>) to consent to use the Terms. If you are a minor under the Age of Majority, please ensure that your guardian has carefully read, understood, and accepted the Terms. You may use the Waltz AI Services or provide information to Waltz only with the consent of your guardian.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">11.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If your guardian does not agree to your use of the Waltz AI Services or to provide us with information in accordance with the Terms, please immediately cease using our Services and notify us promptly so that we can take appropriate measures.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">11.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You represent and warrant that you possess the legal right, capacity and ability to using these Services and agree to the Terms. If you violate the above warranty and purchase or use the services of Waltz AI, Waltz shall not bear any legal liability, including but not limited to the return of the payment. Any losses incurred shall be borne by you or your guardian.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 12 */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Applicable Law and Dispute Resolution</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">12.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    All matters relating to the Services and these Terms of Use, and any dispute or claim arising therefrom or related thereto (in each case, including non-contractual disputes or claims), shall be governed by and construed in accordance with the internal laws of the State of New York without giving effect to any choice or conflict of law provision or rule (whether of the State of New York or any other jurisdiction). Subject to Section 15, any legal suit, action or proceeding arising out of, or related to, these Terms of Use or the Services shall be instituted exclusively in the Southern District of New York or the courts of the State of New York, in each case located in the County of New York, although we retain the right to bring any suit, action or proceeding against you for breach of these Terms of Use in your country of residence or any other relevant country. You waive any and all objections to the exercise of jurisdiction over you by such courts and to venue in such courts.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">12.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    In the interest of resolving disputes between you and Waltz in the most expedient and cost effective manner, you and Waltz agree that any dispute arising out of or in any way related to these Terms of Use, your use of the Site or the Services or the purchase, receipt, order or use any of any course will be resolved by binding arbitration. Arbitration is less formal than a lawsuit in court. Arbitration uses a neutral arbitrator instead of a judge or jury, and arbitrators can award the same damages and relief that a court can award. <strong>YOU UNDERSTAND AND AGREE THAT BY ENTERING INTO THESE TERMS YOU ARE WAIVING THE RIGHT TO A TRIAL BY JURY OR TO PARTICIPATE IN A CLASS ACTION.</strong>
                  </p>
                  <div className="space-y-4 mt-4 pl-6">
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Exceptions.</strong> Despite the provisions of the Section entitled "Generally" directly above, nothing in these Terms of Use will be deemed to waive, preclude, or otherwise limit the right of either party to: (a) pursue an enforcement action through the applicable federal, state, or local agency if that action is available; (b) seek injunctive relief in a court of law; or (c) to file suit in a court of law to address an intellectual property infringement claim.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Arbitrator.</strong> Any arbitration between you and Waltz will be governed by the Federal Arbitration Act, and governed by the Commercial Dispute Resolution Procedures and the Supplementary Procedures for Consumer Related Disputes (collectively, "AAA Rules") of the American Arbitration Association ("AAA"), as modified by these Terms of Use, and will be administered by the AAA. The AAA Rules and filing forms are available online at www.adr.org, by calling the AAA at 1-800-778-7879. The arbitrator has exclusive authority to resolve any dispute relating to the interpretation, applicability, or enforceability of this binding arbitration agreement.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Notice; Process.</strong> A party who intends to seek arbitration must first send a written notice of the dispute to the other party by U.S. Mail or electronic mail ("Notice"). The Notice must: (a) describe the nature and basis of the claim or dispute; and (b) set forth the specific relief sought ("Demand"). The parties will make good faith efforts to resolve the claim directly, but if the parties do not reach an agreement to do so within 30 days after the Notice is received, you or Waltz may commence an arbitration proceeding. During the arbitration, the amount of any settlement offer made by you or Waltz must not be disclosed to the arbitrator until after the arbitrator makes a final decision and award, if any.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Fees.</strong> If you commence arbitration in accordance with these Terms of Use, Waltz will reimburse you for your payment of the filing fee, unless your claim is for more than $15,000 or as set forth below, in which case the payment of any fees will be decided by the AAA Rules. Any arbitration hearing will take place at a location to be agreed upon in New York, New York. If the arbitrator finds that either the substance of your claim or the relief sought in the Demand is frivolous or brought for an improper purpose (as measured by the standards set forth in Federal Rule of Civil Procedure 11(b)), then the payment of all fees will be governed by the AAA Rules. In that case, you agree to reimburse Waltz for all monies previously disbursed by it that are otherwise your obligation to pay under the AAA Rules. Regardless of the manner in which the arbitration is conducted, the arbitrator must issue a reasoned written decision sufficient to explain the essential findings and conclusions on which the decision and award, if any, are based. The arbitrator may make rulings and resolve disputes as to the payment and reimbursement of fees or expenses at any time during the proceeding and upon request from either party made within 14 days of the arbitrator&apos;s ruling on the merits.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>No Class Actions. YOU AND WALTZ AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR REPRESENTATIVE PROCEEDING.</strong> Further, unless both you and Waltz agree otherwise, the arbitrator may not consolidate more than one person&apos;s claims, and may not otherwise preside over any form of a representative or class proceeding.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Modifications to this Arbitration Provision.</strong> If Waltz makes any future change to this arbitration provision, other than a change to Waltz address for notice, you may reject the change by sending us written notice within 30 days of the change to Waltz address for notice, in which case this arbitration provision, as in effect immediately prior to the changes you rejected, will continue to govern any disputes between you and Waltz.
                      </p>
                    </div>
                    <div>
                      <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                        <strong>Enforceability.</strong> If the Section entitled "No Class Actions" is found to be unenforceable or if the entirety of this Section is found to be unenforceable, then the entirety of this Section will be null and void and, in that case, both you and Waltz agree that the exclusive jurisdiction and venue described directly below will govern any action arising out of or related to these Terms of Use or your use of or access of the Site, the Services or the purchase, receipt, order of a course.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">12.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If a User engages in any illegal or infringing activities through the use of this Service, the User shall assume full responsibility, and Waltz shall not bear any legal liability. If such actions cause any loss to Waltz or any third party, the User shall be responsible for full compensation.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 13 */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Limitation on Time to File Claims</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">13.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    <strong>ANY CAUSE OF ACTION OR CLAIM YOU MAY HAVE ARISING OUT OF OR RELATING TO THESE TERMS OF USE OR THE SERVICE MUST BE COMMENCED WITHIN ONE (1) YEAR AFTER THE CAUSE OF ACTION ACCRUES; OTHERWISE, SUCH CAUSE OF ACTION OR CLAIM IS PERMANENTLY BARRED.</strong>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 14 */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Waiver and Severability</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">14.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    No waiver of by Waltz of any term or condition set forth in these Terms of Use shall be deemed a further or continuing waiver of such term or condition or a waiver of any other term or condition, and any failure of Waltz to assert a right or provision under these Terms of Use shall not constitute a waiver of such right or provision. If any provision of these Terms of Use is held by a court or other tribunal of competent jurisdiction to be invalid, illegal or unenforceable for any reason, such provision shall be eliminated or limited to the minimum extent such that the remaining provisions of the Terms of Use will continue in full force and effect.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 15 */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact Us</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">15.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Should you have any complaints, suggestions, or feedback, please contact us. You may send your inquiries to <a href="mailto:info@walz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">info@walz-ai.com</a>.
                    {/* or mail them to the following address: xx */}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 16 */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">16. Miscellaneous</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    In the event that all or part of the rights and obligations under the Terms are transferred to an affiliate of Waltz, Waltz will make reasonable commercial efforts (including but not limited to email, text message, or official website announcements) to contact you and negotiate the relevant matters. At the same time, Waltz guarantees that it will not substantially reduce the quality of the Services available to you.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Without the prior consent of Waltz, you may not assign any rights or obligations under the Terms to a third party.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If any part of the Terms is declared invalid or unenforceable for any reason, it shall not affect the validity of the remaining parts of the Terms, which shall continue to be in force. Any invalid or unenforceable provision will be replaced with another provision that is consistent with the purpose and intent of the Terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.4</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz shall not be liable for any failure to comply with the terms and conditions of the Terms due to circumstances beyond its reasonable control.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.5</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Where required by applicable laws, you understand and agree that Waltz has the right to provide your information and other content provided in the Waltz AI Features to judicial, administrative, and other regulatory authorities upon their request. If your use is suspected of infringing upon the legal rights of others, Waltz also has the right to provide your necessary identity information to the rights holder based on a preliminary judgment and determination of the suspected infringement.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.6</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    You must comply with all applicable laws and regulations that apply to Waltz and/or Services delivered to you under the Terms, which include prohibition or restrictions on destinations, end-users and end use.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.7</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Waltz may send notices to you via in-site messaging or through the telephone, email, or other contact information you provided during the registration of your account or use of the Waltz AI Services. Such notices shall be deemed effective upon dispatch, and you are obligated to ensure the effectiveness of your contact information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">16.8</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Any failure by Waltz to exercise any right or provision of the Terms shall not constitute a waiver of such right or provision unless acknowledged and agreed to by Waltz in writing.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 17: SMS Consent */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">17. SMS Consent</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">17.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    By consenting to Waltz SMS marketing in the checkout and initializing a purchase or subscribing via our subscription tools, you agree to receive recurring text notifications (for your order, including abandoned checkout reminders), text marketing offers, and transactional texts, including requests for reviews from us, even if your mobile number is registered on any state or federal do-not-call list. Message frequency varies. Consent is not a condition of purchase.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">17.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    If you wish to unsubscribe from receiving text marketing messages and notifications, reply with <strong>STOP</strong> to any mobile message sent from us or use the unsubscribe link we provided you within any of our messages. You understand and agree that alternative methods of opting out, such as using alternative words or requests, will not be considered a reasonable means of opting out. We do not charge for the service, but you are responsible for all charges and fees associated with text messaging imposed by your wireless provider. Message and data rates may apply.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 18: Additional Information */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">18. Additional Information</h2>
              <div className="space-y-6">
                <div>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    For any questions, please contact us at <a href="mailto:info@walz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">info@walz-ai.com</a> for more information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">18.1</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    We have the right to modify any telephone number or short code we use to operate the service at any time. You will be notified on such occasions. You agree that any messages you send to a telephone number or short code we have changed, including any <strong>STOP</strong> or <strong>HELP</strong> requests, may not be received, and we will not be liable for honoring requests made in such messages.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">18.2</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    To the extent permitted by applicable law, you agree that we will not be liable for failed, delayed, or misdirected delivery of any information sent through the service, any errors in such information, and/or any action you may or may not take in reliance on the information or Service.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">18.3</h3>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    Your right to privacy is important to us. You can see our <Link href="/privacy-policy" className="text-primary-500 hover:text-primary-600 transition-colors">Privacy Policy</Link> to determine how we collect and use your personal information.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section className="mt-12">
              <div className="flex items-start gap-3 sm:gap-4 mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-8 sm:rounded-12 flex items-center justify-center flex-shrink-0">
                  <Icon name="message-1" className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl sm:text-h3 font-bold text-gray-900 mb-2">Contact Us</h2>
                  <p className="text-sm sm:text-regular text-gray-600 leading-relaxed text-pretty">
                    For any questions, please contact us at:{' '}
                    <a href="mailto:info@waltz-ai.com" className="text-primary-500 hover:text-primary-600 transition-colors">
                      info@waltz-ai.com
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}