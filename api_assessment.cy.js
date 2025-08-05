describe('POST /api/v1/assessment', () => {
  const baseUrl = 'https://baseurl.com/api/v1/assessment';
  const headers = {
    Authorization: 'auth',
    'Content-Type': 'application/json',
  };

  const validPayload = {
    name: 'jessica',
    id_number: 123456,
    region_id: 25,
    lob_id: 1,
    owner_id: 1,
    created_by: 'System',
  };

  it('should create assessment with valid data', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: validPayload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(201); // Sesuaikan jika status bukan 201
      expect(response.body).to.have.property('id');
    });
  });

  it('should fail when name exceeds 25 characters', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        name: 'a'.repeat(26),
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when id_number exceeds 6 digits', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        id_number: 1234567,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when region_id exceeds 5 digits', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        region_id: 123456,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when lob_id is not between 1 and 4', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        lob_id: 5,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when owner_id exceeds 1 digit', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        owner_id: 12,
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when created_by exceeds 50 characters', () => {
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: {
        ...validPayload,
        created_by: 'x'.repeat(51),
      },
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });

  it('should fail when any mandatory field is missing', () => {
    const { name, ...incompletePayload } = validPayload;
    cy.request({
      method: 'POST',
      url: baseUrl,
      headers,
      body: incompletePayload,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });
});
