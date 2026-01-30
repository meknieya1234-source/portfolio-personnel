function Contact() {
  return (
    <section>
      <h2>Contact</h2>
      <p>Email : meknieya1234@gmail.com</p>
      <p>Liens sociaux : Twitter / LinkedIn / GitHub</p>
      <form action="https://formspree.io/f/xxxxxx" method="POST">
        <input type="text" name="name" placeholder="Ton nom" required />
        <input type="email" name="email" placeholder="Ton email" required />
        <textarea name="message" placeholder="Ton message" required></textarea>
        <button type="submit">Envoyer</button>
      </form>
    </section>
  );
}

export default Contact;
