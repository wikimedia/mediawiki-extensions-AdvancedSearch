import SearchPage from '../pageobjects/search.page.js';

describe( 'Advanced Search', () => {

	it( 'adds search parameters to pagination links', async () => {
		await SearchPage.addExamplePages( 2 );
		await SearchPage.open( {
			limit: 1,
			search: 'The',
			ns0: 1,
			'advancedSearch-current': JSON.stringify( { fields: { plain: [ 'dog' ] } } )
		} );
		await ( await $( '.searchresults' ) ).waitForExist();

		// There are pager buttons above and below the results
		for ( const position of [ 'top', 'bottom' ] ) {
			const links = await SearchPage.getSearchPaginationLinks( position );
			await expect( links.length ).toBeGreaterThan( 0 );
			for ( const link of links ) {
				await expect( await link.getAttribute( 'href' ) ).toContain( 'advancedSearch-current' );
			}
		}
	} );
} );
