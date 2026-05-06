/* auth */
const auth = async (config, where, app) => {

  const { token } = where.auth;

  const credential = await config.requestStaticCredential(),
        { jwksUri, issuer, audience } = credential;

  const jwks = await token.createJWKS(jwksUri);

  const auth = {

    // verify
    verify: async (authorizationHeader) => {

      const { bearer } = authorizationHeader;

      if (!bearer) {
        return false;
      }

      const payload = await token.verifyAccessToken(
        bearer, { jwks, issuer, audience },

      ).catch(err => {
        ;;; where.log({ error: err });
        return false;
      });

      return payload ? { sub: payload.sub, scp: payload.scope } : false;

    },

  };

  return auth;

}

export { auth };

