import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router';
import { getPosts, getPost } from './api';
import BlockRenderer from './BlockRenderer';
import { html } from './html';
import './app.css';

/** Pequeño hook para pedir datos con estado de carga y error. */
function useFetch( fn, deps ) {
	const [ state, setState ] = useState( { data: null, error: null } );
	useEffect( () => {
		let activo = true;
		setState( { data: null, error: null } );
		fn()
			.then( ( data ) => activo && setState( { data, error: null } ) )
			.catch( ( error ) => activo && setState( { data: null, error } ) );
		return () => {
			activo = false;
		};
	}, deps ); // eslint-disable-line react-hooks/exhaustive-deps
	return state;
}

function Estado( { error } ) {
	return error ? (
		<p className="estado estado--error">
			No se pudo cargar: { error.message }. ¿Está corriendo <code>npm run wp:start</code>?
		</p>
	) : (
		<p className="estado">Cargando…</p>
	);
}

function ListaEntradas() {
	const { data: posts, error } = useFetch( getPosts, [] );
	if ( ! posts ) {
		return <Estado error={ error } />;
	}
	return (
		<ul className="lista">
			{ posts.map( ( post ) => (
				<li key={ post.id }>
					<Link to={ `/post/${ post.id }` }>{ html( post.title.rendered ) }</Link>
					<time>{ new Date( post.date ).toLocaleDateString( 'es' ) }</time>
				</li>
			) ) }
		</ul>
	);
}

function Entrada() {
	const { id } = useParams();
	const { data: post, error } = useFetch( () => getPost( id ), [ id ] );
	if ( ! post ) {
		return <Estado error={ error } />;
	}
	return (
		<article className="entrada">
			<Link to="/" className="volver">← Entradas</Link>
			<h1>{ html( post.title.rendered ) }</h1>
			<BlockRenderer blocks={ post.blocks_data } />
		</article>
	);
}

function App() {
	return (
		<BrowserRouter>
			<header className="cabecera">
				<Link to="/">Gutenberg Lab</Link>
				<span>Front-end en React · contenido desde WordPress</span>
			</header>
			<main className="contenido">
				<Routes>
					<Route path="/" element={ <ListaEntradas /> } />
					<Route path="/post/:id" element={ <Entrada /> } />
				</Routes>
			</main>
		</BrowserRouter>
	);
}

createRoot( document.getElementById( 'root' ) ).render(
	<StrictMode>
		<App />
	</StrictMode>
);
