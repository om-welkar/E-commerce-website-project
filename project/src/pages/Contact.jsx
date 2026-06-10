function Contact() {
  return (
    <div className="page contact">

      <h1>Contact Us</h1>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Enter Name"
        />

        <input
          type="email"
          placeholder="Enter Email"
        />

        <textarea
          rows="1"
          placeholder="Enter Message"
        ></textarea>

        <button>
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;