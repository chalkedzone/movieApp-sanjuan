const jwt = require("jsonwebtoken");

require('dotenv').config();

// [Section] JSON Web Tokens
/*
- JSON Web Token or JWT is a way of securely passing information from the server to the client or to other parts of a server
- Information is kept secure through the use of the secret code
- Only the system that knows the secret code can decode the encrypted information
*/

module.exports.createAccessToken = (user) => {

	const data = {
		id: user._id,
		email: user.email,
		isAdmin: user.isAdmin
	};

	return jwt.sign(data, process.env.JWT_SECRET_KEY, {});
};


//Token Verification
module.exports.verify = (req, res, next) => {

	let token = req.headers.authorization;

	if (typeof token === "undefined") {
		return res.status(401).send({ auth: "Failed. No Token" });
	} else {

		token = token.slice(7, token.length);

		jwt.verify(token, process.env.JWT_SECRET_KEY, function (err, decodedToken) {
			if (err) {
				return res.status(403).send({
					auth: "Failed",
					message: err.message
				});
			} else {
				req.user = decodedToken;
				next();
			}
		});
	}
};

//Verify Admin
module.exports.verifyAdmin = (req, res, next) => {
	if (req.user.isAdmin) {
		next();
	} else {
		return res.status(403).send({
			auth: "Failed",
			message: "Action Forbidden"
		});
	}
};


/*
[SECTION] Error Handling Middleware
*/
module.exports.errorHandler = (err, req, res, next) => {
	console.error(err);

	const statusCode = err.status || 500;

	const errorMessage = err.message || 'Internal Server Error';

	res.status(statusCode).json({
		error: {
			message: errorMessage,
			errorCode: err.code || 'SERVER_ERROR',
			details: err.details || null
		}
	});
};
