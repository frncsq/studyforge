-- Create the users table.
-- This table stores information about each person who uses the app.
CREATE TABLE users (
    -- id: a unique number for each user.
    -- PRIMARY KEY means this value is unique and identifies each row.
    id SERIAL PRIMARY KEY,

    -- email: the user's email address.
    -- UNIQUE means no two users can have the same email.
    -- NOT NULL means this field must always be filled in.
    email VARCHAR(255) UNIQUE NOT NULL,

    -- name: the user's display name.
    -- NOT NULL means this field is required.
    name VARCHAR(255) NOT NULL,

    -- password_hash: the hashed password.
    -- We store the encrypted version, not the plain password.
    -- NOT NULL means it must exist.
    password_hash TEXT NOT NULL,

    -- created_at: the date and time when the user was created.
    -- TIMESTAMP WITH TIME ZONE stores date + time with timezone information.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the decks table.
-- A deck is a collection of flashcards, like a study set.
CREATE TABLE decks (
    -- id: unique identifier for each deck.
    id SERIAL PRIMARY KEY,

    -- user_id: the user who owns this deck.
    -- This is a foreign key to the users table.
    -- It connects each deck to the correct user.
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- title: the name of the deck.
    -- Example: "Biology Chapter 1"
    title VARCHAR(255) NOT NULL,

    -- description: optional details about the deck.
    -- TEXT can hold longer content than VARCHAR.
    description TEXT,

    -- created_at: the date and time the deck was created.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the flashcards table.
-- A flashcard usually has a question and an answer.
CREATE TABLE flashcards (
    -- id: unique identifier for each flashcard.
    id SERIAL PRIMARY KEY,

    -- deck_id: which deck this flashcard belongs to.
    -- It connects the flashcard to a specific deck.
    deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE,

    -- question: the prompt or question side of the flashcard.
    -- NOT NULL means it must be filled in.
    question TEXT NOT NULL,

    -- answer: the answer side of the flashcard.
    -- NOT NULL means it must be filled in.
    answer TEXT NOT NULL,

    -- created_at: when the flashcard was created.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the summaries table.
-- A summary is a generated explanation tied to a deck.
CREATE TABLE summaries (
    id SERIAL PRIMARY KEY,
    deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the quizzes table.
-- A quiz is a set of questions the user can answer.
CREATE TABLE quizzes (
    -- id: unique identifier for each quiz.
    id SERIAL PRIMARY KEY,

    -- deck_id: the deck the quiz belongs to.
    -- This connects the quiz to the correct study set.
    deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE CASCADE,

    -- title: the quiz name.
    title VARCHAR(255) NOT NULL,

    -- description: optional description of the quiz.
    description TEXT,

    -- created_at: the date and time the quiz was created.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create the quiz_questions table.
-- This stores generated multiple choice and true/false questions for a quiz.
CREATE TABLE quiz_questions (
    id SERIAL PRIMARY KEY,
    quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    answer TEXT NOT NULL,
    explanation TEXT,
    question_type VARCHAR(32) NOT NULL DEFAULT 'multiple_choice',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
