import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, Shield, TrendingUp, Users, X } from 'lucide-react'
import { Formik, Form } from 'formik'

import Button from '@/components/ui/CustomComponent/Button/Button'
import FormikTextField from '@/components/ui/Formik/FormikTextField/FormikTextField'
import EnquiryFormValidation from './EnquiryFormValidation'

interface EnquiryFormModalProps {
  Id: string | number
  entityType?: string
  handleSubmit: (values: any, formikHelpers: any) => Promise<void>
  defaultValues?: Partial<EnquiryFormValues>
}

interface EnquiryFormValues {
  entity_type: string
  entity_id?: string | number | null
  name: string
  email: string
  phone: string
  message: string
}

const CONSENT_TEXT =
  'I consent to sharing my email address and contact number with the property owner or agent for further communication.'

const EnquiryFormCard = ({
  Id,
  entityType,
  handleSubmit,
  defaultValues,
}: EnquiryFormModalProps) => {
  const [showDisclaimer, setShowDisclaimer] = useState(false)
  const [disclaimerViewed, setDisclaimerViewed] = useState(false)
  const [consentChecked, setConsentChecked] = useState(false)

  const initialValues: EnquiryFormValues = {
    entity_type: entityType || '',
    entity_id: Id ? Id : null,
    name: defaultValues?.name || '',
    email: defaultValues?.email || '',
    phone: defaultValues?.phone || '',
    message: '',
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.01 }}
        className="rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100/30 p-6 shadow-sm"
      >
        <div className="mb-6 text-center">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#2a1407]"
          >
            <Users size={24} className="text-white" />
          </motion.div>

          <h3 className="mb-2 text-xl font-bold text-gray-900">
            Have an Enquiry?
          </h3>

          <p className="text-sm text-gray-600">
            Share your requirement — we’re here to assist you.
          </p>
        </div>

        <ul className="mb-6 space-y-3">
          {[
            {
              icon: Home,
              text: 'Get quick answers for any property-related enquiries',
            },
            {
              icon: TrendingUp,
              text: 'Receive expert guidance tailored to your needs',
            },
            {
              icon: Shield,
              text: 'Verified information for safe and clear decision-making',
            },
          ].map((item, idx) => {
            const Icon = item.icon

            return (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3 text-sm text-gray-700"
              >
                <Icon
                  size={18}
                  className="mt-0.5 flex-shrink-0 text-yellow-600"
                />
                <span>{item.text}</span>
              </motion.li>
            )
          })}
        </ul>

        <div className="space-y-3">
          <Formik
            initialValues={initialValues}
            validationSchema={EnquiryFormValidation}
            onSubmit={(values, formikHelpers) => {
              if (!consentChecked || !disclaimerViewed) return
              return handleSubmit(values, formikHelpers)
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
                {/* Name */}
                <div>
                  <FormikTextField
                    type="text"
                    label="Name"
                    name="name"
                    readOnly
                    placeholder="Enter your name"
                    className="w-full rounded-md border border-gray-300 bg-gray-100 p-2 text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Email */}
                <div>
                  <FormikTextField
                    type="email"
                    label="Email"
                    name="email"
                    placeholder="Enter your email"
                    readOnly
                    className="w-full rounded-md border border-gray-300 bg-gray-100 p-2 text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Phone */}
                <div>
                  <FormikTextField
                    type="tel"
                    label="Mobile Number"
                    name="phone"
                    placeholder="Enter your mobile number"
                    readOnly
                    className="w-full rounded-md border border-gray-300 bg-gray-100 p-2 text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Message */}
                <div>
                  <FormikTextField
                    label="Message"
                    as="textarea"
                    name="message"
                    placeholder="Enter your message..."
                    className="w-full rounded-lg border border-yellow-200 bg-white px-4 py-3 transition-all focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>

                {/* Consent */}
                <div className="rounded-lg border border-yellow-200 bg-white p-3">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="enquiry-consent"
                      type="checkbox"
                      checked={consentChecked}
                      disabled={!disclaimerViewed}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-1 h-4 w-4 flex-shrink-0 cursor-pointer accent-yellow-600 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                    <div className="flex-1">
                      <button
                        type="button"
                        onClick={() => setShowDisclaimer(true)}
                        className="text-left text-sm font-medium text-black transition-colors hover:text-blue-600 hover:underline"
                      >
                        {CONSENT_TEXT}
                      </button>

                      {!disclaimerViewed && (
                        <p className="mt-1 text-xs text-gray-500">
                          Please read the disclaimer before giving consent.
                        </p>
                      )}

                      {disclaimerViewed && (
                        <p className="mt-1 text-xs text-green-700">
                          You can now provide your consent.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Connect */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={
                      isSubmitting || !consentChecked || !disclaimerViewed
                    }
                    onClick={() => {}}
                    className="w-full rounded-md bg-[#2a1407] px-4 py-2 text-white hover:bg-[#2a1407] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isSubmitting ? 'Connecting...' : 'Connect'}
                  </Button>

                  {!consentChecked && (
                    <p className="mt-2 text-center text-xs text-gray-500">
                      Read the disclaimer and accept the consent to connect.
                    </p>
                  )}
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </motion.div>

      {/* Disclaimer Popup */}
      {showDisclaimer && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-disclaimer-title"
        >
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowDisclaimer(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-black"
              aria-label="Close disclaimer"
            >
              <X size={20} />
            </button>

            <div className="mb-4 flex items-center gap-2">
              <Shield className="text-yellow-600" size={23} />

              <h3
                id="enquiry-disclaimer-title"
                className="text-lg font-bold text-gray-900"
              >
                Disclaimer
              </h3>
            </div>

            <p className="text-sm leading-7 text-gray-700">
              Vaazhga Valamudan is a property listing platform. Buyers are
              responsible for independently verifying ownership, documents,
              and approvals before any transaction.
            </p>

            <button
              type="button"
              onClick={() => {
                setDisclaimerViewed(true)
                setShowDisclaimer(false)
              }}
              className="mt-6 w-full rounded-lg bg-[#2a1407] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#641717]"
            >
              I Have Read the Disclaimer
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default EnquiryFormCard