import { render } from 'preact';

import './index.css';
import  "./Pwa";
import { Login } from './Login';
import { Main } from './Main';
import { useEffect, useState } from 'preact/hooks';
import { chatService } from './ChatService';

function App() {
	let [ renderCount, setRenderCount ] = useState( 1 ); 
    console.log( "App render count: " + renderCount ); 
    
	useEffect( () => 
    { 
        const listener = () => setRenderCount( x => x + 1 ); 
        chatService.addListener( listener ); 
        return () => chatService.removeListener( listener ); 
    }, [] ); 
    return chatService.inbox ? <Main /> : <Login /> 
}

function Resource(props) {
	return (
		<a href={props.href} target="_blank" class="resource">
			<h2>{props.title}</h2>
			<p>{props.description}</p>
		</a>
	);
}

render(<App />, document.getElementById('app'));
