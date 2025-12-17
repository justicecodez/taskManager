import * as yup from 'yup'

export const loginInitialValues={
    email:"",
    password:"",
};

export const registerInitialValues={
    name:"", email:"", password:"", password_confirmation:""
}

export const loginValidation=yup.object({
    email:yup.string().email('Must be a valid Email').max(100, 'Maximum of 100 characters').required('Email is required'),
    password:yup.string().max(64, 'Maximum of 64 Character').min(8, 'Minimum of 8 characters').required()
})

export const registerValidation=yup.object({
    name:yup.string().min(3, 'Minimum of 3 characters').max(64, 'Maximum of 64 characters').required('Name is required'),
    email:yup.string().email('Must be a valid Email').max(100, 'Maximum of 100 characters').required('Email is required'),
    password:yup.string().max(64, 'Maximum of 64 Character').min(8, 'Minimum of 8 characters').required('password is required'),
    password_confirmation:yup.string().oneOf([yup.ref('password')], 'Passwords must match').max(64, 'Maximum of 64 Character').min(8, 'Minimum of 8 characters').required('password is required'),
})