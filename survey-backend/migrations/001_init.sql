-- Survey answers (input)
CREATE TABLE IF NOT EXISTS surveys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL,
    activity_level VARCHAR(50) NOT NULL,
    goal VARCHAR(50) NOT NULL,
    workouts_per_week INTEGER NOT NULL,
    sleep_hours DECIMAL(3,1) NOT NULL,
    stress_level INTEGER NOT NULL,
    water_liters DECIMAL(3,1) NOT NULL,
    fastfood_frequency VARCHAR(50) NOT NULL,
    smokes BOOLEAN NOT NULL
);

-- Calculated insights (output)
CREATE TABLE IF NOT EXISTS insights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    -- Structured data
    user_info JSONB NOT NULL,
    gauges JSONB NOT NULL,
    scores JSONB NOT NULL,
    radar JSONB NOT NULL,
    charts JSONB NOT NULL,
    insight JSONB NOT NULL,
    recommendations JSONB NOT NULL,
    flags JSONB NOT NULL,

    -- Metadata
    version VARCHAR(50) NOT NULL,

    UNIQUE(survey_id)
);

CREATE INDEX IF NOT EXISTS idx_surveys_created_at ON surveys(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_insights_survey_id ON insights(survey_id);
