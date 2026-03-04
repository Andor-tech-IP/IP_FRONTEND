import * as React from 'react';

export interface IAppProps {
}

export function Unauthorized(props: IAppProps) {
  return (
    <div>
       <h1>u'r not authorized to access this page</h1>
    </div>
  );
}
