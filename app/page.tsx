import Image from "next/image"
import { VideoBackground } from "@/components/video-background"

export default function Page() {
  return (
    <main>
      <header className="w-full p-6">
        <h1 className="text-center text-[55px] font-medium">Tu Dieta</h1>
      </header>
      <div className="relative grid grid-cols-1 overflow-hidden px-6 md:grid-cols-2">
        <VideoBackground />
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/diet-food-PUD4BCL.webp"
            alt="Plato de pollo con quinoa y verduras"
            width={4000}
            height={2733}
            sizes="(min-width: 768px) calc(50vw - 124px), calc(100vw - 148px)"
            quality={50}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/pexels-jonathanborba-35247175.webp"
            alt="Imagen de alimentos saludables"
            width={5464}
            height={8192}
            sizes="(min-width: 768px) calc(50vw - 124px), calc(100vw - 148px)"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/images.jpeg"
            alt="Variedad de alimentos, como frutas, verduras, carnes y lácteos"
            width={482}
            height={414}
            sizes="(min-width: 768px) calc(50vw - 124px), calc(100vw - 148px)"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative m-[50px] h-[50vh] min-w-0">
          <Image
            src="/images/istockphoto-1425232352-1024x1024.jpg"
            alt="Alimentos saludables"
            width={1024}
            height={1024}
            sizes="(min-width: 768px) calc(50vw - 124px), calc(100vw - 148px)"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </main>
  )
}
