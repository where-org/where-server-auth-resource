/* auth */
const auth = async (config, where, app) => {

  const { jwt } = where.auth;

  const credential = await config.requestStaticCredential(),
        { jwksUri, ...option } = credential;

  const jwks = await jwt.createJWKS(jwksUri);

  const auth = {

    // verify
    verify: async (ref, token) => {

      const { bearer } = token;

      if (!bearer) {
        return false;
      }

      const verified = await jwt.verify(bearer, jwks, option).catch(err => {
        ;;; where.log({ error: err.message });
        return false;
      });

      const user = verified
        ? { sub: verified.sub, scp: verified.scope }
        : false;

      return user;

    },

  };

  return auth;

}

export { auth };

