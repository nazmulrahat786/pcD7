import React from 'react';

const Links = ({navs}) => {
    return (
        <div className='border-b '>
            <li><a href={navs.path}>{navs.name}</a></li>
        </div>
    );
};

export default Links;