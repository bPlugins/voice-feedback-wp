// REST base comes from rest_url() so it works on sub-directory installs and plain permalinks.
const getApiBase = () =>
	( window.bplvfSettings?.restUrl || '/wp-json/bplvf/v1/' ).replace( /\/$/, '' );

export async function apiFetch( url = '', method = 'GET', body = null ) {
	const headers = {
		'Content-Type': 'application/json',
		'X-WP-Nonce': window.bplvfSettings?.nonce || '',
	};

	const options = { method, headers };

	if ( body ) {
		options.body = JSON.stringify( body );
	}

	const response = await fetch( `${ getApiBase() }${ url }`, options );

	if ( ! response.ok ) {
		const err = await response.json().catch( () => ( {} ) );
		throw new Error( err?.message || 'Something went wrong' );
	}

	return response.json();
}
