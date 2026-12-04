SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS fitness_tracker
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE fitness_tracker;


SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS AccountLOG, UsersAccounts, Cardio, ExercisesMuscleGroups, WorkoutExercises,
  Workouts, Calories, Supplements, NutritionalValues, FoodTracker, MedicalRecovery, Injuries,
  Massage, Mobility, Sleep, Recovery, WeightHistory, Measurements, MuscleGroups, Exercises,
  Food, DailyLog, Users, supplements, categories, users;
SET FOREIGN_KEY_CHECKS = 1;


CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  Age INT NULL,
  Sex VARCHAR(3) DEFAULT 'N/A',
  ActiveLevel ENUM('sedentary', 'active', 'very active') NULL,
  Target ENUM('lose weight', 'gain weight', 'gain muscle', 'maintain', 'become more active') NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE supplements (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NULL,
  name VARCHAR(60) NOT NULL,
  dose VARCHAR(20) NOT NULL,
  mealLog ENUM('breakfast', 'lunch', 'dinner', 'snack 1', 'snack 2', 'snack 3') NOT NULL DEFAULT 'breakfast',
  taken BOOLEAN NOT NULL DEFAULT FALSE,
  role VARCHAR(100) NOT NULL DEFAULT '',
  brand VARCHAR(100) NOT NULL DEFAULT '',
  startDate DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_supplements_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_supplements_category
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL,
  INDEX idx_supplements_user (user_id)
);


CREATE TABLE DailyLog (
    LogID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT UNSIGNED,
    FOREIGN KEY (UserID) REFERENCES users(id) ON DELETE CASCADE,
    Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Steps BIGINT DEFAULT 0,
    WaterIntake TEXT DEFAULT '0L',
    CaloriesEaten INT DEFAULT 0,
    CaloriesLeft INT,
    SelfNotes TEXT DEFAULT '-'
);

CREATE TABLE Food (
    FoodID INT PRIMARY KEY AUTO_INCREMENT,
    Barcode BIGINT,
    Name VARCHAR(120),
    Category ENUM('fruit', 'vegetable', 'meat', 'fish/seafood', 'eggs', 'dairy', 'grains/cereals', 'pasta/rice', 'nuts', 'oils/fats', 'sweets/snacks', 'beverages', 'sauce/condiments', 'supplements', 'fast-food', 'bread/bakery', 'legumes/pulses')
);

CREATE TABLE Exercises (
    ExerciseID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(80),
    PR VARCHAR(50) DEFAULT 'x KG/y REPS',
    ExecutionForm TEXT
);

CREATE TABLE MuscleGroups (
    MGID INT PRIMARY KEY AUTO_INCREMENT,
    TargetMuscle VARCHAR(60)
);

CREATE TABLE Measurements (
    MeasureID INT PRIMARY KEY AUTO_INCREMENT,
    Date TIMESTAMP,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    Neck INT,
    Chest INT,
    Arm INT,
    Waist INT,
    Hips INT,
    Glutes INT,
    Thigh INT,
    Calf INT
);

CREATE TABLE WeightHistory (
    HistID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    KG FLOAT,
    Date TIMESTAMP,
    MeanWeight_week FLOAT
);

CREATE TABLE Recovery (
    RecovID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    Date TIMESTAMP,
    RecovType VARCHAR(50)
);

CREATE TABLE Sleep (
    SleepID INT PRIMARY KEY AUTO_INCREMENT,
    RecovID INT,
    FOREIGN KEY (RecovID) REFERENCES Recovery(RecovID) ON DELETE CASCADE,
    NumberOfHours INT,
    SleepScore INT CHECK(SleepScore <= 5),
    TimeOfGoingToSleep TIME,
    TimeOfWakingUp TIME
);

CREATE TABLE Mobility (
    MobilID INT PRIMARY KEY AUTO_INCREMENT,
    RecovID INT,
    FOREIGN KEY (RecovID) REFERENCES Recovery(RecovID) ON DELETE CASCADE,
    Exercise VARCHAR(60),
    TargetArea VARCHAR(60)
);

CREATE TABLE Massage (
    MassageID INT PRIMARY KEY AUTO_INCREMENT,
    RecovID INT,
    FOREIGN KEY (RecovID) REFERENCES Recovery(RecovID) ON DELETE CASCADE,
    Type VARCHAR(60),
    MuscleGroup VARCHAR(50)
);

CREATE TABLE Injuries (
    UserID INT UNSIGNED,
    FOREIGN KEY (UserID) REFERENCES users(id) ON DELETE CASCADE,
    InjuryID INT PRIMARY KEY AUTO_INCREMENT,
    Diagnosis TEXT,
    MuscleGroup VARCHAR(60),
    Status TEXT
);

CREATE TABLE MedicalRecovery (
    MedicalID INT PRIMARY KEY AUTO_INCREMENT,
    RecovID INT,
    FOREIGN KEY (RecovID) REFERENCES Recovery(RecovID) ON DELETE CASCADE,
    InjuryID INT,
    FOREIGN KEY (InjuryID) REFERENCES Injuries(InjuryID) ON DELETE CASCADE,
    Type VARCHAR(60)
);

CREATE TABLE FoodTracker (
    EntryID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    FoodID INT,
    FOREIGN KEY (FoodID) REFERENCES Food(FoodID) ON DELETE CASCADE,
    Grams INT,
    Meal VARCHAR(60)
);

CREATE TABLE NutritionalValues (
    CalsID INT PRIMARY KEY AUTO_INCREMENT,
    FoodID INT,
    FOREIGN KEY (FoodID) REFERENCES Food(FoodID) ON DELETE CASCADE,
    Protein VARCHAR(50),
    Carbs VARCHAR(50),
    Sugar VARCHAR(50),
    Fibers VARCHAR(50),
    Fats VARCHAR(50),
    SaturatedFats VARCHAR(50),
    Salt VARCHAR(50)
);

CREATE TABLE Calories (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    UserID INT UNSIGNED,
    FOREIGN KEY (UserID) REFERENCES users(id) ON DELETE CASCADE,
    Maintance INT,
    Deficit INT,
    Surplus INT
);

CREATE TABLE Workouts (
    WorkoutID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    Date TIMESTAMP,
    Type VARCHAR(50),
    SelfNotes TEXT
);

CREATE TABLE WorkoutExercises (
    WorkoutEXID INT PRIMARY KEY AUTO_INCREMENT,
    WorkoutID INT,
    FOREIGN KEY (WorkoutID) REFERENCES Workouts(WorkoutID) ON DELETE CASCADE,
    ExerciseID INT,
    FOREIGN KEY (ExerciseID) REFERENCES Exercises(ExerciseID) ON DELETE CASCADE,
    SetType VARCHAR(20),
    Sets INT,
    Reps INT,
    Weight INT,
    RIR INT,
    Duration VARCHAR(20)
);

CREATE TABLE ExercisesMuscleGroups (
    EMGID INT PRIMARY KEY AUTO_INCREMENT,
    MGID INT,
    FOREIGN KEY (MGID) REFERENCES MuscleGroups(MGID) ON DELETE CASCADE,
    ExerciseID INT,
    FOREIGN KEY (ExerciseID) REFERENCES Exercises(ExerciseID) ON DELETE CASCADE,
    Role ENUM('primary', 'secondary', 'stabilizer')
);

CREATE TABLE Cardio (
    CardioID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    Type TEXT,
    CalsBurned_hour INT
);


CREATE TABLE AccountLOG (
    ActionID INT PRIMARY KEY AUTO_INCREMENT,
    LogID INT,
    FOREIGN KEY (LogID) REFERENCES DailyLog(LogID) ON DELETE CASCADE,
    UserID INT UNSIGNED,
    FOREIGN KEY (UserID) REFERENCES users(id) ON DELETE CASCADE,
    Date TIMESTAMP,
    Action VARCHAR(50)
);



INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Demo User', 'demo@fitness.local', 'not-set-until-s11');

INSERT INTO categories (name) VALUES
  ('Performance'), ('Recovery'), ('Sleep'), ('Vitamins & minerals');

INSERT INTO supplements (user_id, category_id, name, dose, mealLog, taken, role, brand, startDate) VALUES
  (1, 1, 'creatine', '6 g', 'breakfast', FALSE, 'Strength and power output during training', '', '2026-09-01'),
  (1, 3, 'magnesium bisglycinate', '400mg', 'dinner', FALSE, 'Sleep quality and muscle relaxation', '', '2026-10-15'),
  (1, 2, 'magnesium', '400 mg', 'lunch', FALSE, 'Recovery and muscle function', '', '2026-10-15'),
  (1, NULL, 'omega-3', '1000 mg', 'lunch', FALSE, '', '', NULL);


INSERT INTO MuscleGroups (TargetMuscle) VALUES
  ('Upper Trapezius'), ('Middle Trapezius'), ('Lower Trapezius'), ('Latissimus Dorsi'), ('Rhomboid'),
  ('Levator Scapulae'), ('Iliocostalis'), ('Longissimus'), ('Spinalis'),
  ('Pectoralis Major (Clavicular)'), ('Pectoralis Major (Sternal)'), ('Pectoralis Major (Abdominal)'),
  ('Pectoralis Minor'), ('Serratus Anterior'),
  ('Rectus Abdominis'), ('External Obliques'), ('Internal Obliques'), ('Transversus Abdominis'),
  ('Anterior Deltoid'), ('Lateral Deltoid'), ('Posterior Deltoid'),
  ('Biceps Brachii (Long Head)'), ('Biceps Brachii (Short Head)'), ('Brachialis'),
  ('Triceps Brachii (Long Head)'), ('Triceps Brachii (Lateral Head)'), ('Triceps Brachii (Medial Head)'),
  ('Brachioradial'),
  ('Gluteus Maximus'), ('Gluteus Medius'), ('Gluteus Minimus'),
  ('Rectus Femoris'), ('Vastus Lateralis'), ('Vastus Medialis'), ('Vastus Intermedius'), ('Sartorius'),
  ('Biceps Femoris (Long Head)'), ('Biceps Femoris (Short Head)'), ('Semitendinosus'), ('Semimembranosus'),
  ('Adductor'),
  ('Gastrocnemius (Medial Head)'), ('Gastrocnemius (Lateral Head)'), ('Soleus'), ('Tibialis Anterior');
