export const metadata = { title: "Data Deletion Request | Triposta" };

export default function DeleteUserData() {
  return (
    <section className="section-pad mx-auto max-w-3xl py-20 text-white/75">
      <h1 className="font-display text-4xl font-bold text-white">Data Deletion Request</h1>

      <div className="mt-10 space-y-6 leading-relaxed">
        <p>
          If you'd like us to delete any personal information you've shared
          with Triposta (name, email, phone number, trip enquiry details),
          email us at <a href="mailto:hello@triposta.com" className="text-gold-400 underline">hello@triposta.com</a>{" "}
          with the subject line "Data Deletion Request" from the email
          address you used to contact us.
        </p>
        <p>
          We'll confirm your identity and remove your data from our records
          within 30 days, except where we're required to retain it for legal
          or accounting purposes.
        </p>
      </div>
    </section>
  );
}
