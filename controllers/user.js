const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require("../auth");

const { errorHandler } = require('../auth');


module.exports.registerUser = (req, res) => {

    if (!req.body.email || !req.body.email.includes("@")) {
        return res.status(400).send({ message: 'Invalid email format' });
    }

    if (!req.body.password || req.body.password.length < 8) {
        return res.status(400).send({ message: 'Password must be atleast 8 characters long' });
    }

    return User.findOne({ email: req.body.email })
        .then(existingUser => {

            if (existingUser) {
                return res.status(409).send({ message: 'Duplicate email found' });
            }

            let newUser = new User({
                email: req.body.email,
                password: bcrypt.hashSync(req.body.password, 10)
            });

            return newUser.save()
                .then(() => res.status(201).send({ message: 'Registered Successfully' }))
                .catch(error => errorHandler(error, req, res));
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.loginUser = (req, res) => {

    if (!req.body.email || !req.body.email.includes("@")) {
        return res.status(400).send({ message: 'Invalid email format' });
    }

    return User.findOne({ email: req.body.email })
        .then(result => {
            if (result == null) {
                return res.status(404).send({ message: 'No email found' });
            } else {
                const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);
                if (isPasswordCorrect) {

                    return res.status(200).send({
                        access: auth.createAccessToken(result)
                    });
                } else {
                    return res.status(401).send({ message: 'Incorrect email or password' });
                }
            }
        })
        .catch(error => errorHandler(error, req, res));
};
