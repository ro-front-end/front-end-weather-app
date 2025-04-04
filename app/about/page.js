import Head from "next/head";

export default function About() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center">
      <Head>
        <title>About - Weather App</title>
        <meta name="description" content="About the Weather Forecast App" />
      </Head>

      {/* Main Container */}
      <div className="max-w-4xl w-full p-6 bg-neutral-900 rounded-3xl shadow-lg backdrop-blur-md">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-orange-400 mb-8">
          About This Project
        </h1>

        {/* General Tools Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
            General Tools
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            The following tools were used throughout the development of this
            project:
          </p>
          <ul className="list-disc list-inside text-gray-300 mt-2 ml-4">
            <li>
              <strong>OpenWeather API</strong>: To fetch real-time weather data
              for cities worldwide.
            </li>
            <li>
              <strong>Axios</strong>: For making HTTP requests to the
              OpenWeather API and backend endpoints.
            </li>
            <li>
              <strong>Postman</strong>: To validate and test API routes during
              development.
            </li>
          </ul>
        </section>

        {/* Backend Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Backend</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            The backend is built using the following technologies:
          </p>
          <ul className="list-disc list-inside text-gray-300 mt-2 ml-4">
            <li>
              <strong>Express</strong>: A Node.js framework for handling HTTP
              routes and requests.
            </li>
            <li>
              <strong>Mongoose</strong>: To interact with MongoDB using schemas
              and models.
            </li>
            <li>
              <strong>Dotenv</strong>: For securely managing environment
              variables.
            </li>
            <li>
              <strong>CORS</strong>: To allow cross-origin requests between the
              frontend and backend.
            </li>
            <li>
              <strong>MongoDB Atlas</strong>: A cloud-based database service for
              storing application data.
            </li>
          </ul>
        </section>

        {/* Frontend Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">
            Frontend
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            The frontend is developed using the following technologies:
          </p>
          <ul className="list-disc list-inside text-gray-300 mt-2 ml-4">
            <li>
              <strong>Next.js</strong>: A React framework for building modern
              and efficient applications.
            </li>
            <li>
              <strong>Tailwind CSS</strong>: For styling the user interface
              quickly and responsively.
            </li>
          </ul>
        </section>

        {/* Design Section */}
        <section>
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Design</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            The interface is designed with a minimalist and modern approach,
            using the primary colors:
          </p>
          <div className="flex gap-4 mt-4">
            <div className="w-12 h-12 bg-orange-400 rounded-full shadow-md"></div>
            <div className="w-12 h-12 bg-cyan-400 rounded-full shadow-md"></div>
          </div>
          <p className="text-gray-300 mt-2">
            These colors represent energy and freshness, creating a pleasant
            visual experience.
          </p>
        </section>
      </div>
    </div>
  );
}
