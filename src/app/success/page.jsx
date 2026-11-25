import { checkOutVerify } from '@/lib/action/equipment'
import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'



export default async function Success({ searchParams }) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)')

  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent']
  })
   const {
        status,
        customer_email,
        metadata,
      payment_intent,
      payment_status
    } = checkoutSession

  if (status === 'open') {
    return redirect('/')
  }

  if (status === 'complete' && payment_status === 'paid') {
    console.log("payment", {status,
        customer_email,
        metadata,
      payment_intent,
      payment_status})
      const result=await checkOutVerify(session_id)
      console.log({result})
    return (
      <section id="success">
        <p>
          We appreciate your business! A confirmation email will be sent to{' '}
         . If you have any questions, please email{' '}
          <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    )
  }
}