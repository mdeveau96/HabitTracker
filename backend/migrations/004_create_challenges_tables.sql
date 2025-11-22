-- Create challenges table
CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    goal VARCHAR(500) NOT NULL, -- Description of the challenge goal
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure end date is after start date
    CHECK (end_date > start_date)
);

-- Create challenge_members table
CREATE TABLE challenge_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    challenge_id UUID NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    progress INTEGER DEFAULT 0,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure user can only join a challenge once
    UNIQUE(challenge_id, user_id)
);

-- Create indexes
CREATE INDEX idx_challenges_owner_user_id ON challenges(owner_user_id);
CREATE INDEX idx_challenges_dates ON challenges(start_date, end_date);
CREATE INDEX idx_challenge_members_challenge_id ON challenge_members(challenge_id);
CREATE INDEX idx_challenge_members_user_id ON challenge_members(user_id);
CREATE INDEX idx_challenge_members_progress ON challenge_members(challenge_id, progress DESC);
