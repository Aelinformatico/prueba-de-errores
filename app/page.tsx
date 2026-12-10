import Image from "next/image"

export default function Page() {
  return (
    <main>
      <header className="w-full p-6">
        <h1 className="text-center text-[55px] font-medium">Tu Dieta</h1>
      </header>
      <div className="relative grid grid-cols-1 overflow-hidden px-6 md:grid-cols-2">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/6286095-uhd_2160_3840_25fps.mp4" type="video/mp4" />
        </video>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/diet-food-PUD4BCL.jpg"
            alt="Plato de pollo con quinoa y verduras"
            width={4000}
            height={2733}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/pexels-jonathanborba-35247175.jpg"
            alt="Imagen de alimentos saludables"
            width={5464}
            height={8192}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/images.jpeg"
            alt="Variedad de alimentos, como frutas, verduras, carnes y lácteos"
            width={482}
            height={414}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/istockphoto-1425232352-1024x1024.jpg"
            alt="Alimentos saludables"
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </main>
  )
}
