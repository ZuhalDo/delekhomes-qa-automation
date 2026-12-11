import fs from 'fs';

class ListingApi {
	constructor(request, accessToken){
		this.request = request;
		this.accessToken = accessToken;
	}

	async createListing(listingData){
		const data = {
			...listingData,
			images: fs.createReadStream('./data/1.jpg'),

		};

		const response = await this.request.post('/api/estate-objects', {
			multipart: data,
			headers: {
				authorization: `Bearer ${this.accessToken}`
			}
		});

		const body = await response.json();
		return body;
	}

	async deleteListing(id){
		const response = await this.request.delete(`/api/estate-objects/${id}`, {
			headers: {
				authorization: `Bearer ${this.accessToken}`
			}
		});
		return response;
	}
}
export default ListingApi;
