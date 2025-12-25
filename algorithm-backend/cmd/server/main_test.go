package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestCalculate_ValidInput(t *testing.T) {
	server := httptest.NewServer(NewRouter())
	defer server.Close()

	payload := `{
		"name": "Тест",
		"age": 30,
		"activity_level": "Средний",
		"goal": "Улучшение здоровья",
		"workouts_per_week": 3,
		"sleep_hours": 7.5,
		"stress_level": 5,
		"water_liters": 2.0,
		"fastfood_frequency": "Редко",
		"smokes": false
	}`

	resp, err := http.Post(
		server.URL+"/api/v1/calculate",
		"application/json",
		strings.NewReader(payload),
	)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200, got %d", resp.StatusCode)
	}

	var result map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		t.Fatal(err)
	}

	// Verify required top-level fields exist
	requiredFields := []string{"user", "gauges", "scores", "radar", "charts", "insight", "recommendations", "version"}
	for _, field := range requiredFields {
		if _, ok := result[field]; !ok {
			t.Errorf("missing required field: %s", field)
		}
	}

	// Verify version
	if result["version"] != "insights.v2" {
		t.Errorf("expected version insights.v2, got %v", result["version"])
	}
}

func TestCalculate_InvalidAge(t *testing.T) {
	server := httptest.NewServer(NewRouter())
	defer server.Close()

	payload := `{
		"name": "Тест",
		"age": 150,
		"activity_level": "Средний",
		"goal": "Улучшение здоровья",
		"workouts_per_week": 3,
		"sleep_hours": 7.5,
		"stress_level": 5,
		"water_liters": 2.0,
		"fastfood_frequency": "Редко",
		"smokes": false
	}`

	resp, err := http.Post(
		server.URL+"/api/v1/calculate",
		"application/json",
		strings.NewReader(payload),
	)
	if err != nil {
		t.Fatal(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusBadRequest {
		t.Fatalf("expected 400, got %d", resp.StatusCode)
	}

	var result map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		t.Fatal(err)
	}

	if _, ok := result["error"]; !ok {
		t.Error("expected error field in response")
	}
}
