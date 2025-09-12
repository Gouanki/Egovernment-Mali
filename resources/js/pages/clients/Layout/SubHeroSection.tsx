import { ReactNode } from 'react';

function SubHeroSection({ children }: { children: ReactNode }) {
    return (
        <section className="max-h-[350px] bg-gradient-to-r from-[#1A3A6C] to-[#1A3A6C]/80">
            <div className="mx-auto grid max-w-screen-xl px-4 py-8 lg:grid-cols-12 lg:gap-8 lg:py-8 xl:gap-0">
                <div className="mr-auto place-self-center pb-8 lg:col-span-7">
                    <h1 className="mb-4 max-w-2xl text-4xl leading-none font-extrabold tracking-tight md:text-5xl xl:text-6xl dark:text-white">
                        {children}
                    </h1>
                </div>
                <div className="hidden lg:col-span-5 lg:mt-0 lg:flex">
                    <img src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/hero/phone-mockup.png" alt="mockup" />
                </div>
            </div>
        </section>
    );
}

export default SubHeroSection;
