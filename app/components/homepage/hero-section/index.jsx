// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaFacebook, FaTwitterSquare } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      <Image
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-matrix-text-primary md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is {' '}
            <span className=" text-matrix-green">{personalData.name}</span>
            {` , I'm a Professional `}
            <span className=" text-matrix-teal">{personalData.designation}</span>
            .
          </h1>

          <div className="my-12 flex items-center gap-5">
            {personalData.github && (
              <Link
                href={personalData.github}
                target='_blank'
                className="transition-all text-matrix-green hover:text-matrix-lime hover:scale-125 hover:drop-shadow-matrix duration-300"
              >
                <BsGithub size={30} />
              </Link>
            )}
            {personalData.linkedIn && (
              <Link
                href={personalData.linkedIn}
                target='_blank'
                className="transition-all text-matrix-green hover:text-matrix-lime hover:scale-125 hover:drop-shadow-matrix duration-300"
              >
                <BsLinkedin size={30} />
              </Link>
            )}
            {personalData.facebook && (
              <Link
                href={personalData.facebook}
                target='_blank'
                className="transition-all text-matrix-green hover:text-matrix-lime hover:scale-125 hover:drop-shadow-matrix duration-300"
              >
                <FaFacebook size={30} />
              </Link>
            )}
            {personalData.leetcode && (
              <Link
                href={personalData.leetcode}
                target='_blank'
                className="transition-all text-matrix-green hover:text-matrix-lime hover:scale-125 hover:drop-shadow-matrix duration-300"
              >
                <SiLeetcode size={30} />
              </Link>
            )}
            {personalData.twitter && (
              <Link
                href={personalData.twitter}
                target='_blank'
                className="transition-all text-matrix-green hover:text-matrix-lime hover:scale-125 hover:drop-shadow-matrix duration-300"
              >
                <FaTwitterSquare size={30} />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link href="#contact" className="bg-gradient-to-r to-matrix-green from-matrix-teal p-[1px] rounded-full transition-all duration-300 hover:from-matrix-lime hover:to-matrix-green hover:shadow-matrix">
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-matrix-bg-primary rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-matrix-text-primary no-underline transition-all duration-200 ease-out  md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <Link className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-matrix-green to-matrix-teal px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-matrix-dark no-underline transition-all duration-200 ease-out hover:shadow-matrix-lg hover:text-matrix-dark hover:no-underline md:font-semibold" role="button" target="_blank" href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </Link>
          </div>

        </div>
        <div className="order-1 lg:order-2 from-matrix-bg-primary border-matrix-green/30 relative rounded-lg border bg-gradient-to-r to-matrix-card shadow-matrix">
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-matrix-green to-matrix-teal"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-matrix-teal to-transparent"></div>
          </div>
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-200"></div>
            </div>
          </div>
          <div className="overflow-hidden border-t-[2px] border-matrix-green/20 px-4 lg:px-8 py-4 lg:py-8 bg-matrix-dark/30">
            <code className="font-mono text-xs md:text-sm lg:text-base">
              <div className="blink">
                <span className="mr-2 text-matrix-green font-semibold">const</span>
                <span className="mr-2 text-matrix-text-primary">coder</span>
                <span className="mr-2 text-matrix-green font-semibold">=</span>
                <span className="text-matrix-text-muted">{'{'}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">name:</span>
                <span className="text-matrix-text-muted">{`'`}</span>
                <span className="text-matrix-teal font-medium">Hamza Gillani</span>
                <span className="text-matrix-text-muted">{`',`}</span>
              </div>
              <div className="ml-4 lg:ml-8 mr-2">
                <span className="text-matrix-text-primary">skills:</span>
                <span className="text-matrix-text-muted">{`['`}</span>
                <span className="text-matrix-teal font-medium">React Native</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">React.js</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">TypeScript</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">NestJS</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">Laravel</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">.NET Core</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">PostgreSQL</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">Docker</span>
                <span className="text-matrix-text-muted">{"', '"}</span>
                <span className="text-matrix-teal font-medium">AWS</span>
                <span className="text-matrix-text-muted">{"'],"}</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">hardWorker:</span>
                <span className="text-matrix-lime font-semibold">true</span>
                <span className="text-matrix-text-muted">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">quickLearner:</span>
                <span className="text-matrix-lime font-semibold">true</span>
                <span className="text-matrix-text-muted">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">problemSolver:</span>
                <span className="text-matrix-lime font-semibold">true</span>
                <span className="text-matrix-text-muted">,</span>
              </div>
              <div>
                <span className="ml-4 lg:ml-8 mr-2 text-matrix-green font-semibold">hireable:</span>
                <span className="text-matrix-lime font-semibold">function</span>
                <span className="text-matrix-text-muted">{'() {'}</span>
              </div>
              <div>
                <span className="ml-8 lg:ml-16 mr-2 text-matrix-lime font-semibold">return</span>
                <span className="text-matrix-text-muted">{`(`}</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-matrix-teal">this.</span>
                <span className="mr-2 text-matrix-text-primary">hardWorker</span>
                <span className="text-matrix-green font-semibold">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-matrix-teal">this.</span>
                <span className="mr-2 text-matrix-text-primary">problemSolver</span>
                <span className="text-matrix-green font-semibold">&amp;&amp;</span>
              </div>
              <div>
                <span className="ml-12 lg:ml-24 text-matrix-teal">this.</span>
                <span className="mr-2 text-matrix-text-primary">skills.length</span>
                <span className="mr-2 text-matrix-green font-semibold">&gt;=</span>
                <span className="text-matrix-lime font-semibold">5</span>
              </div>
              <div><span className="ml-8 lg:ml-16 mr-2 text-matrix-text-muted">{`);`}</span></div>
              <div><span className="ml-4 lg:ml-8 text-matrix-text-muted">{`};`}</span></div>
              <div><span className="text-matrix-text-muted">{`};`}</span></div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;