export default function Page() {
  const tileClass = "relative m-[50px] h-[50vh] min-w-0 bg-[length:200%_200%] bg-no-repeat"

  return (
    <main>
      <header className="w-full p-6">
        <h1 className="text-center text-[55px] font-medium">Tu Dieta</h1>
      </header>
      <div className="relative grid grid-cols-1 overflow-hidden px-6 md:grid-cols-2">
        <div
          role="img"
          aria-label="Plato de pollo con quinoa y verduras"
          style={{ backgroundImage: "url('/images/diet-hero.webp')" }}
          className="relative m-[50px] h-[50vh] min-w-0 bg-cover bg-center bg-no-repeat"
        />
        <div
          role="img"
          aria-label="Imagen de alimentos saludables"
          style={{ backgroundImage: "url('/images/diet-sprite.webp')" }}
          className={`${tileClass} bg-[position:100%_0]`}
        />
        <div
          role="img"
          aria-label="Variedad de alimentos, como frutas, verduras, carnes y lácteos"
          style={{ backgroundImage: "url('/images/diet-sprite.webp')" }}
          className={`${tileClass} bg-[position:0_100%]`}
        />
        <div
          role="img"
          aria-label="Alimentos saludables"
          style={{ backgroundImage: "url('/images/diet-sprite.webp')" }}
          className={`${tileClass} bg-[position:100%_100%]`}
        />
      </div>
    </main>
  )
}
