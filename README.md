# FitPlanHub - Fitness Platform

A unique backend and frontend project focused on trainers, fitness plans, and paid subscriptions.

## Project Structure

### Backend (Spring Boot)

Located in the `/backend` directory:

- **Framework**: Spring Boot 3.2.0 and Java 17
- **Database**: H2 during development and PostgreSQL for production
- **Authentication**: JWT token along with Spring Security
- **Features**: 
  - Role-based user and trainer authentication
  - CRUD operations for fitness plans
  - Subscription management
  - Trainers can be followed and unfollowed
  - Custom feed

### Frontend (Next.js)

Located in the root directory:

- **Framework**: Next.js 15 with the App Router
- **Styling**: Tailwind CSS version 4
- **UI Components**: shadcn/ui
- **Features**:
  - A landing page to browse fitness plans
  - User authentication (login and signup)
  - Trainer dashboards for fitness plan management
  - User feeds containing plans from trainers they are following
  - Subscription management
  - Trainers can be followed, and trainer profiles are created

## API Endpoints

### Authentication

POST /api/auth/signup - Register new user/trainer account.

API POST /api/auth/login  which also logs in and issues a JWT token.

### Fitness Plans

GET /api/plans/all - Get out all plans.

GET /api/plans/{id} - Get plan information - GET /api/plans/{id} - Retrieve plan details - GET /api/plans/{id} - Access plan info - GET /api/plans/{id} - See plan details - GET /api/plans/{id} - View plan information.

GET /api/plans/feed` - Get plans of followed trainers.

/api/plans/subscribed - Get which plans user is on.

API POST /plans - Create plan (for trainers only).

/api/plans/{id} PUT  Update plan (for trainers only).

DELETE /api/plans/{id} - Remove plan (trainers only).

POST /api/plans/{id}/join` - Join a plan.

Remove /api/plans/{id}/subscribe` - Cancel plan subscription.

### Users & Trainers 
- GPS `/api/users/trainers` - Obtains a list of trainers.  
- GPS `/api/users/trainers/{id}` - Obtains a certain trainers profile.  
- GPS `/api/users/following` - Obtains a list of trainers a user is following.  
- PUS `/api/users/trainers/{id}/follow` - A user can follow a trainer.  
- DEU `/api/users/trainers/{id}/follow` - A user can unfollow a trainer. 
  
### Features 
#### For Users 
- Can view all available fitness plans.  
- Can subscribe to fitness plans (simulated payment).  
- Can follow trainers.  
- Has personalized feed showing fitness plans from trainers they follow.  
- Can see full details of a fitness plan after subscribing.  
#### For Trainers 
- Can create, edit and delete fitness plans.  
- Can specify plan price and duration.  
- Can see and track how many subscribers are on their plans.  
- Can administrate multiple plans from a single control desk.  

### Technology Stack 
#### Backend:  
- Spring Boot (`3.2.0`)  
- Spring Security with JWT  
- Spring Data JPA  
- H2 Database  
- Lombok  
- Maven  

#### Frontend:  
- Next.js (`15`)  
- React (`19`)  
- TypeScript  
- Tailwind CSS (`4.0`)  
- shadcn/ui components  
- Lucide React icons

