function DeveloperContact() {
  const contacts = [
    {
      label: "Email",
      value: "vmoige198@gmail.com",
      href: "mailto:vmoige198@gmail.com",
    },
    {
      label: "Phone",
      value: "0759554616",
      href: "tel:0759554616",
    },
    {
      label: "Instagram",
      value: "@editz_with._viv",
      href: "https://www.instagram.com/editz_with._viv",
    },
    {
      label: "LinkedIn",
      value: "vivian-moige",
      href: "https://www.linkedin.com/in/vivian-moige-23199240a/",
    },
    {
      label: "GitHub",
      value: "@Vivi04-tech",
      href: "https://github.com/Vivi04-tech",
    },
  ];

  return (
    <section id="contact" className="relative py-16 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <div
          className="
          rounded-2xl p-6 md:p-9
          border border-white/10
          bg-white/[0.045]
          backdrop-blur-xl
          text-center
        "
        >
          <p className="text-purple-400 text-xs font-semibold tracking-[0.25em] mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Build Something
            <span className="text-purple-400"> Great.</span>
          </h2>

          <p className="text-gray-300/80 text-sm leading-7 max-w-xl mx-auto mb-8">
            I'm open to connecting with people, exploring opportunities and
            discussing ideas involving technology and software development.
          </p>

          {/* Contact details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-left">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={
                  contact.label === "Phone" || contact.label === "Email"
                    ? undefined
                    : "_blank"
                }
                rel="noopener noreferrer"
                className="
                  rounded-xl p-4
                  border border-white/10
                  bg-white/[0.04]
                  hover:border-purple-400/50
                  hover:bg-purple-500/[0.08]
                  transition-all duration-300
                "
              >
                <p className="text-purple-400 text-xs font-semibold mb-2">
                  {contact.label}
                </p>

                <p className="text-gray-200 text-sm break-words">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeveloperContact;
