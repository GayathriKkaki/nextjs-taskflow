import { submitContactForm } from "./actions";
import SubmitButton from "./SubmitButton";

export default function ContactForm() {
  return (
    <form action={submitContactForm}>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
      </div>

      <SubmitButton />
    </form>
  );
}
