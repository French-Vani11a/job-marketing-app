import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import FAQAccordion from '../components/FAQAccordion'
import WhatsAppButton from '../components/WhatsAppButton'
import Button from '../components/Button'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'

const FAQ_ITEMS = [
  {
    question: 'Do job seekers pay to submit their details?',
    answer:
      'No. It is completely free for job seekers to submit their details and CV. We never charge candidates for our recruitment services.',
  },
  {
    question: 'How do I submit my CV?',
    answer:
      'Visit our Job Seekers page, fill in the form with your details, and upload your CV in PDF, DOC, or DOCX format. You can also send your CV to us directly via WhatsApp.',
  },
  {
    question: 'How long does it take to be contacted?',
    answer:
      'Our team reviews new submissions regularly. If a suitable opportunity is available, we will reach out as soon as possible. If not immediately, your details remain on file for future opportunities.',
  },
  {
    question: 'Do you guarantee employment?',
    answer:
      'We cannot guarantee employment, but we work hard to match qualified candidates with suitable vacancies based on employer requirements and your profile.',
  },
  {
    question: 'Can employers request temporary or contract workers?',
    answer:
      'Yes. We assist employers with full-time, part-time, contract, temporary, and internship placements, depending on their staffing needs.',
  },
  {
    question: 'What industries do you recruit for?',
    answer:
      'We recruit across a wide range of industries, including retail & hospitality, manufacturing, construction, finance & accounting, healthcare, logistics & transport, admin & office support, and sales & marketing.',
  },
  {
    question: 'How do employers submit vacancies?',
    answer:
      'Employers can visit our Employers page and complete our staffing request form with the role details, or contact us directly via WhatsApp or email.',
  },
  {
    question: 'How is personal information handled?',
    answer:
      'We treat all personal and company information confidentially. Details submitted are only used for recruitment purposes and are not shared without consent.',
  },
  {
    question: 'Can I contact you directly on WhatsApp?',
    answer:
      'Yes. You can reach us directly on WhatsApp for quick questions, to submit your CV, or to discuss a staffing request.',
  },
]

export default function FAQ() {
  return (
    <div>
      <section className="bg-royal-light">
        <div className="mx-auto max-w-screen-xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-royal shadow-sm">
            FAQ
          </span>
          <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-bold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500">
            Answers to common questions from job seekers and employers.
          </p>
        </div>
      </section>

      <section className="section max-w-screen-md">
        <Card className="px-6 sm:px-8">
          <FAQAccordion items={FAQ_ITEMS} />
        </Card>

        <Card className="mt-10 flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <SectionHeader title="Still have questions?" align="left" />
            <p className="mt-2 text-sm text-gray-500">
              Reach out to our team directly and we&apos;ll be happy to help.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
            <WhatsAppButton message={WHATSAPP_MESSAGES.general} />
          </div>
        </Card>
      </section>
    </div>
  )
}
