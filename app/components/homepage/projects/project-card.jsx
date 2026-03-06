// @flow strict

import * as React from 'react';

function ProjectCard({ project }) {

  return (
    <div className="border-matrix-green/30 relative rounded-lg border bg-matrix-card/95 w-full shadow-matrix backdrop-blur-md backdrop-saturate-150" style={{ WebkitBackdropFilter: 'blur(12px) saturate(150%)', backdropFilter: 'blur(12px) saturate(150%)' }}>
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-matrix-green to-matrix-teal"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-matrix-teal to-transparent"></div>
      </div>
      <div className="px-4 lg:px-8 py-3 lg:py-5 relative">
        <div className="flex flex-row space-x-1 lg:space-x-2 absolute top-1/2 -translate-y-1/2">
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-red-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-orange-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-green-200"></div>
        </div>
        <p className="text-center ml-3 text-matrix-green text-base lg:text-xl">
          {project.name}
        </p>
      </div>
      <div className="overflow-hidden border-t-[2px] border-matrix-green/20 px-4 lg:px-8 py-4 lg:py-8 bg-matrix-dark/50">
        <code className="font-mono text-xs md:text-sm lg:text-base">
          <div className="blink">
            <span className="mr-2 text-matrix-green font-semibold">const</span>
            <span className="mr-2 text-matrix-text-primary">project</span>
            <span className="mr-2 text-matrix-green font-semibold">=</span>
            <span className="text-matrix-text-muted">{'{'}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">name:</span>
            <span className="text-matrix-text-muted">{`'`}</span>
            <span className="text-matrix-teal font-medium">{project.name}</span>
            <span className="text-matrix-text-muted">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-matrix-text-primary">tools:</span>
            <span className="text-matrix-text-muted">{` ['`}</span>
            {
              project.tools.map((tag, i) => (
                <React.Fragment key={i}>
                  <span className="text-matrix-teal font-medium">{tag}</span>
                  {
                    project.tools?.length - 1 !== i &&
                    <span className="text-matrix-text-muted">{`', '`}</span>
                  }
                </React.Fragment>
              ))
            }
            <span className="text-matrix-text-muted">{"],"}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-matrix-text-primary">myRole:</span>
            <span className="text-matrix-lime font-medium">{project.role}</span>
            <span className="text-matrix-text-muted">,</span>
          </div>
          <div className="ml-4 lg:ml-8 mr-2">
            <span className="text-matrix-text-primary">Description:</span>
            <span className="text-matrix-text-secondary">{' ' + project.description}</span>
            <span className="text-matrix-text-muted">,</span>
          </div>
          <div><span className="text-matrix-text-muted">{`};`}</span></div>
        </code>
      </div>
    </div>
  );
};

export default ProjectCard;