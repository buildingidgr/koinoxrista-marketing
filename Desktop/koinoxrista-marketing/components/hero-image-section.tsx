interface HeroImageSectionProps {
  image: {
    src: string;
    alt: string;
  };
  darkImage?: {
    src: string;
    alt: string;
  };
}

const HeroImageSection = ({
  image = {
    src: "/hero.png",
    alt: "Building expense management dashboard illustration",
  },
  darkImage,
}: HeroImageSectionProps) => {
  return (
    <section className="py-8 overflow-hidden">
      <div className="mx-auto max-w-7xl [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]">
        <div className="[perspective:1800px] [mask-image:linear-gradient(to_right,black_50%,transparent_100%)] -mr-16 pl-16 lg:-mr-56 lg:pl-56">
          <div className="[transform:rotateX(20deg)]">
            <div className="lg:h-[44rem] relative skew-x-[.36rad]">
              {/* Browser Frame with 3D effect */}
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border">
                {/* Browser Header */}
                <div className="bg-gray-200 dark:bg-gray-700 px-4 py-3 flex items-center space-x-2">
                  {/* Browser Controls */}
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  {/* Address Bar */}
                  <div className="flex-1 bg-white dark:bg-gray-800 rounded-md px-3 py-1 text-sm text-gray-500 dark:text-gray-400">
                    koinoxrista.com/dashboard
                  </div>
                </div>
                {/* Browser Content */}
                <div className="bg-white dark:bg-gray-900 relative">
                  <div className="relative w-full h-auto">
                    {/* Light mode image */}
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto object-cover dark:hidden"
                    />
                    {/* Dark mode image */}
                    {darkImage && (
                      <img
                        src={darkImage.src}
                        alt={darkImage.alt}
                        className="w-full h-auto object-cover hidden dark:block"
                      />
                    )}
                    {/* Fallback for dark mode if no dark image provided */}
                    {!darkImage && (
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-auto object-cover hidden dark:block"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { HeroImageSection };
