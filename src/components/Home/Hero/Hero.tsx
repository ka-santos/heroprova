import Image from 'next/image';
import hero from '@../../public/Hero.png';

export default function Hero() {
  return (
    <section className='bg-[var(--black)] px-[10%] py-12 lg:px-[10%]'>
      <div className='mx-auto flex max-w-9xl flex-col items-center justify-between gap-5 lg:flex-row'>
        <div className='w-full lg:w-1/2'>

          <div className='hero-content'>

            <h1 className='text-4xl font-semibold leading-[1.05] text-[var(--prim)] md:text-6xl lg:text-[5rem]'>
              No Pain
              <span className='block'>No Gain</span>
            </h1>

            <p className='GolosText mt-10 text-lg text-[var(--prim-light)] md:text-xl'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, corrupti inventore. Quam, aliquam 
            </p>

            <div className='mt-8 flex flex-wrap items-center gap-4'>
              <button className='GolosText rounded-md bg-[var(--second)] px-12 py-3 text-lg text-[var(--white)] transition-all duration-300 hover:opacity-50'>
                Saiba Mais
              </button>

              <button className='GolosText rounded-md border border-[var(--prim)] px-8 py-3 text-lg text-[var(--prim)] transition-all duration-300 hover:bg-[var(--black)] hover:text-[var(--white)]'>
                Planos
              </button>
            </div>
          </div>
        </div>

        <div className='w-full lg:w-1/2'>
          <div className='hero-image'>
            <Image
              src={hero}
              alt='Imagem Banner'
              className='relative z-10 w-full md:w-[100%] lg:w-[100%]'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
