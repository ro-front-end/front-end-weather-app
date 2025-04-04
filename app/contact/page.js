import Head from "next/head";
import { FaEnvelope, FaLinkedin, FaGlobe } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center">
      <Head>
        <title>Contact - Weather App</title>
        <meta
          name="description"
          content="Contact information for Rodrigo Arellano Ganem"
        />
      </Head>

      {/* Main Container */}
      <div className="max-w-4xl w-full p-6 bg-neutral-900 rounded-3xl shadow-lg backdrop-blur-md">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-orange-400 mb-8">
          Contact Me
        </h1>

        {/* Contact Information Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            Feel free to reach out to me through the following channels:
          </p>
          <ul className="list-none text-gray-300 mt-2 ml-4 space-y-4">
            {/* Email */}
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-cyan-400 text-xl" />
              <a
                href="mailto:newmearound@outlook.com"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                newmearound@outlook.com
              </a>
            </li>

            {/* LinkedIn */}
            <li className="flex items-center gap-2">
              <FaLinkedin className="text-cyan-400 text-xl" />
              <a
                href="https://www.linkedin.com/in/rodrigo-arellano-ganem/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                linkedin.com/in/rodrigo-arellano-ganem
              </a>
            </li>

            {/* Portfolio */}
            <li className="flex items-center gap-2">
              <FaGlobe className="text-cyan-400 text-xl" />
              <a
                href="https://portfolio-front-end-rodrigo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Portfolio
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
