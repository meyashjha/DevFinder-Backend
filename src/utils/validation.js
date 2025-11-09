// validator.js
function validateReq(body) {
    const { firstName, lastName, emailId, password, gender, age, skills, photoUrl } = body;

    // Email check
    if (!(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailId))) {
        throw new Error(" Email not valid!");
    }

    // Password check
    if (password && !(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(password))) {
        throw new Error(" Password is too weak");
    }

    // Skills check
    if (skills && skills.length > 30) {
        throw new Error(" Skills cannot be more than 30!");
    }
}

const validateEditProfileReq = (req) => {
    const allowedFields = ['firstName','lastName','gender','age','skills','photoUrl','about'];
    const isEditValid = Object.keys(req.body).every((field) => allowedFields.includes(field));
    if (!isEditValid) {
        throw new Error("Invalid fields in request");
    }
}

module.exports = { validateReq, validateEditProfileReq };
