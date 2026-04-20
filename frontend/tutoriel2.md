# Cours complet sur React Hook Form avec Yup

## Table des matières
1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Les bases de React Hook Form](#les-bases-de-react-hook-form)
4. [Intégration avec Yup](#intégration-avec-yup)
5. [Validation avancée](#validation-avancée)
6. [Gestion des erreurs](#gestion-des-erreurs)
7. [Cas pratiques](#cas-pratiques)

## Introduction

### Qu'est-ce que React Hook Form ?
React Hook Form est une librairie React pour gérer les formulaires de manière performante avec une approche basée sur les hooks.

### Qu'est-ce que Yup ?
Yup est un validateur de schémas JavaScript pour la validation des valeurs des formulaires.

### Pourquoi les utiliser ensemble ?
- **React Hook Form** : Gestion performante des états du formulaire
- **Yup** : Validation puissante et déclarative
- **Combinaison** : Meilleure des deux mondes

## Installation

```bash
# Installation des dépendances
npm install react-hook-form yup @hookform/resolvers

# Ou avec yarn
yarn add react-hook-form yup @hookform/resolvers
```

## Les bases de React Hook Form

### 1. Formulaire simple sans validation

```jsx
import { useForm } from 'react-hook-form';

function SimpleForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input 
        {...register("firstName")} 
        placeholder="Prénom" 
      />
      
      <input 
        {...register("lastName")} 
        placeholder="Nom" 
      />
      
      <button type="submit">Soumettre</button>
    </form>
  );
}
```

### 2. Validation de base avec React Hook Form

```jsx
function BasicValidation() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input 
        {...register("email", { 
          required: "L'email est requis",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Email invalide"
          }
        })} 
        placeholder="Email" 
      />
      {errors.email && <span>{errors.email.message}</span>}

      <input 
        {...register("age", { 
          required: "L'âge est requis",
          min: {
            value: 18,
            message: "L'âge minimum est 18 ans"
          },
          max: {
            value: 99,
            message: "L'âge maximum est 99 ans"
          }
        })} 
        type="number"
        placeholder="Âge" 
      />
      {errors.age && <span>{errors.age.message}</span>}

      <button type="submit">Soumettre</button>
    </form>
  );
}
```

## Intégration avec Yup

### 1. Configuration de base

```jsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Définition du schéma de validation
const schema = yup.object({
  firstName: yup
    .string()
    .required('Le prénom est requis')
    .min(2, 'Le prénom doit avoir au moins 2 caractères'),
  
  lastName: yup
    .string()
    .required('Le nom est requis')
    .min(2, 'Le nom doit avoir au moins 2 caractères'),
  
  email: yup
    .string()
    .email('Email invalide')
    .required('L\'email est requis'),
  
  age: yup
    .number()
    .typeError('L\'âge doit être un nombre')
    .required('L\'âge est requis')
    .min(18, 'Vous devez avoir au moins 18 ans')
    .max(99, 'L\'âge maximum est 99 ans')
});

function YupForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input {...register("firstName")} placeholder="Prénom" />
        {errors.firstName && <span>{errors.firstName.message}</span>}
      </div>

      <div>
        <input {...register("lastName")} placeholder="Nom" />
        {errors.lastName && <span>{errors.lastName.message}</span>}
      </div>

      <div>
        <input {...register("email")} placeholder="Email" />
        {errors.email && <span>{errors.email.message}</span>}
      </div>

      <div>
        <input {...register("age")} type="number" placeholder="Âge" />
        {errors.age && <span>{errors.age.message}</span>}
      </div>

      <button type="submit">Soumettre</button>
    </form>
  );
}
```

## Validation avancée

### 1. Validation conditionnelle

```jsx
const advancedSchema = yup.object({
  hasCompany: yup.boolean(),
  companyName: yup
    .string()
    .when('hasCompany', {
      is: true,
      then: (schema) => schema.required('Le nom de l\'entreprise est requis'),
      otherwise: (schema) => schema.notRequired()
    }),
  
  password: yup
    .string()
    .required('Le mot de passe est requis')
    .min(8, 'Le mot de passe doit avoir au moins 8 caractères')
    .matches(/[a-z]/, 'Doit contenir une minuscule')
    .matches(/[A-Z]/, 'Doit contenir une majuscule')
    .matches(/[0-9]/, 'Doit contenir un chiffre'),
  
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre')
    .required('La confirmation du mot de passe est requise')
});

function AdvancedForm() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(advancedSchema)
  });

  const hasCompany = watch('hasCompany');

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>
          <input type="checkbox" {...register("hasCompany")} />
          Je suis une entreprise
        </label>
      </div>

      {hasCompany && (
        <div>
          <input {...register("companyName")} placeholder="Nom de l'entreprise" />
          {errors.companyName && <span>{errors.companyName.message}</span>}
        </div>
      )}

      <div>
        <input 
          type="password" 
          {...register("password")} 
          placeholder="Mot de passe" 
        />
        {errors.password && <span>{errors.password.message}</span>}
      </div>

      <div>
        <input 
          type="password" 
          {...register("confirmPassword")} 
          placeholder="Confirmer le mot de passe" 
        />
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
      </div>

      <button type="submit">Soumettre</button>
    </form>
  );
}
```

### 2. Validation de dates

```jsx
const dateSchema = yup.object({
  birthDate: yup
    .date()
    .typeError('Date de naissance invalide')
    .required('La date de naissance est requise')
    .max(new Date(), 'La date ne peut pas être dans le futur')
    .test('age', 'Vous devez avoir au moins 18 ans', function(value) {
      const today = new Date();
      const birthDate = new Date(value);
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 18;
    }),
  
  startDate: yup
    .date()
    .required('La date de début est requise'),
  
  endDate: yup
    .date()
    .min(yup.ref('startDate'), 'La date de fin doit être après la date de début')
    .required('La date de fin est requise')
});
```

### 3. Validation de tableaux

```jsx
const arraySchema = yup.object({
  hobbies: yup
    .array()
    .of(
      yup.object({
        name: yup.string().required('Le nom du hobby est requis'),
        level: yup.string().oneOf(['débutant', 'intermédiaire', 'expert']).required('Le niveau est requis')
      })
    )
    .min(1, 'Au moins un hobby est requis')
    .max(5, 'Maximum 5 hobbies')
});
```

## Gestion des erreurs

### 1. Affichage personnalisé des erreurs

```jsx
function ErrorHandlingForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    // Simulation d'une requête API
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <input 
          {...register("email")} 
          placeholder="Email"
          className={errors.email ? 'error' : ''}
        />
        {errors.email && (
          <div className="error-message">
            ⚠ {errors.email.message}
          </div>
        )}
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Envoi en cours...' : 'Soumettre'}
      </button>
    </form>
  );
}
```

### 2. Styles CSS pour les erreurs

```css
.form-group {
  margin-bottom: 1rem;
}

input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
}

input.error {
  border-color: #ff4444;
  background-color: #fff8f8;
}

.error-message {
  color: #ff4444;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

## Cas pratiques

### 1. Formulaire d'inscription complet

```jsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const registrationSchema = yup.object({
  profile: yup.object({
    firstName: yup.string().required('Le prénom est requis').min(2),
    lastName: yup.string().required('Le nom est requis').min(2),
    birthDate: yup.date().required('La date de naissance est requise').max(new Date())
  }),
  contact: yup.object({
    email: yup.string().email('Email invalide').required('L\'email est requis'),
    phone: yup.string().matches(/^[0-9]{10}$/, 'Numéro de téléphone invalide'),
    address: yup.object({
      street: yup.string().required('La rue est requise'),
      city: yup.string().required('La ville est requise'),
      zipCode: yup.string().matches(/^[0-9]{5}$/, 'Code postal invalide')
    })
  }),
  account: yup.object({
    username: yup.string().required('Le nom d\'utilisateur est requis').min(3),
    password: yup.string().required('Le mot de passe est requis').min(8),
    confirmPassword: yup.string()
      .oneOf([yup.ref('password'), null], 'Les mots de passe doivent correspondre')
      .required('La confirmation est requise'),
    terms: yup.boolean().oneOf([true], 'Vous devez accepter les conditions')
  })
});

function RegistrationForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(registrationSchema)
  });

  const onSubmit = async (data) => {
    try {
      // Envoi des données à l'API
      console.log('Données soumises:', data);
      alert('Inscription réussie!');
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="registration-form">
      <fieldset>
        <legend>Profil</legend>
        
        <input {...register("profile.firstName")} placeholder="Prénom" />
        {errors.profile?.firstName && <span>{errors.profile.firstName.message}</span>}
        
        <input {...register("profile.lastName")} placeholder="Nom" />
        {errors.profile?.lastName && <span>{errors.profile.lastName.message}</span>}
        
        <input {...register("profile.birthDate")} type="date" />
        {errors.profile?.birthDate && <span>{errors.profile.birthDate.message}</span>}
      </fieldset>

      <fieldset>
        <legend>Contact</legend>
        
        <input {...register("contact.email")} placeholder="Email" type="email" />
        {errors.contact?.email && <span>{errors.contact.email.message}</span>}
        
        <input {...register("contact.phone")} placeholder="Téléphone" />
        {errors.contact?.phone && <span>{errors.contact.phone.message}</span>}
        
        <input {...register("contact.address.street")} placeholder="Rue" />
        {errors.contact?.address?.street && <span>{errors.contact.address.street.message}</span>}
        
        <input {...register("contact.address.city")} placeholder="Ville" />
        {errors.contact?.address?.city && <span>{errors.contact.address.city.message}</span>}
        
        <input {...register("contact.address.zipCode")} placeholder="Code postal" />
        {errors.contact?.address?.zipCode && <span>{errors.contact.address.zipCode.message}</span>}
      </fieldset>

      <fieldset>
        <legend>Compte</legend>
        
        <input {...register("account.username")} placeholder="Nom d'utilisateur" />
        {errors.account?.username && <span>{errors.account.username.message}</span>}
        
        <input {...register("account.password")} type="password" placeholder="Mot de passe" />
        {errors.account?.password && <span>{errors.account.password.message}</span>}
        
        <input {...register("account.confirmPassword")} type="password" placeholder="Confirmer le mot de passe" />
        {errors.account?.confirmPassword && <span>{errors.account.confirmPassword.message}</span>}
        
        <label>
          <input type="checkbox" {...register("account.terms")} />
          J'accepte les conditions d'utilisation
        </label>
        {errors.account?.terms && <span>{errors.account.terms.message}</span>}
      </fieldset>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Inscription...' : 'S\'inscrire'}
      </button>
    </form>
  );
}
```

### 2. Custom Hook réutilisable

```jsx
// hooks/useUserForm.js
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const userSchema = yup.object({
  // Votre schéma ici
});

export const useUserForm = (defaultValues = {}) => {
  return useForm({
    resolver: yupResolver(userSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      ...defaultValues
    }
  });
};

// Composant utilisant le custom hook
function UserForm() {
  const { register, handleSubmit, formState: { errors } } = useUserForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Votre formulaire ici */}
    </form>
  );
}
```

## Bonnes pratiques

1. **Séparation des schémas** : Créez des fichiers séparés pour vos schémas Yup
2. **Custom Hooks** : Réutilisez la logique des formulaires avec des custom hooks
3. **Validation côté serveur** : Toujours valider les données côté serveur également
4. **Accessibilité** : Utilisez les labels et les messages d'erreur accessibles
5. **Performance** : Évitez les re-rendus inutiles avec `useForm`

## Conclusion

React Hook Form + Yup est une combinaison puissante pour :
- ✅ Gestion performante des formulaires
- ✅ Validation déclarative et robuste
- ✅ Meilleure expérience développeur
- ✅ Code maintenable et réutilisable

Cette approche vous permettra de créer des formulaires complexes tout en gardant votre code propre et maintenable.