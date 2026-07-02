export class AppController {
  scanMeal(body: any) {
    return {
      statusCode: 201,
      body: {
        "status": "success",
        "data": {
          "meal_id": "meal_884f9c1b-29a3-4a11-a885-3b9cd4121ea2",
          "detected_items": [
            {
              "name": "Grilled Salmon",
              "confidence": 0.98,
              "estimated_weight_g": 150
            },
            {
              "name": "Quinoa",
              "confidence": 0.94,
              "estimated_weight_g": 120
            },
            {
              "name": "Steamed Broccoli",
              "confidence": 0.96,
              "estimated_weight_g": 80
            }
          ],
          "nutritional_summary": {
            "calories": 480,
            "macronutrients": {
              "protein_g": 42,
              "carbohydrates_g": 31,
              "fats_g": 20
            },
            "glycemic_load": 4.2
          },
          "cycle_phase_insights": {
            "current_phase": "luteal",
            "suitability": "high",
            "pcos_benefit": "Rich in Omega-3 fatty acids and complex carbs, which help manage insulin sensitivity and support progesterone production during the luteal phase."
          }
        }
      }
    };
  }

  logCycle(body: any) {
    return {
      statusCode: 200,
      body: {
        "status": "success",
        "data": {
          "log_id": "log_20260702_u9921",
          "saved_at": new Date().toISOString(),
          "cycle_insights": {
            "predicted_phase": "ovulatory",
            "days_until_next_phase": 2,
            "actionable_tips": "Estrogen levels are peaking. This is a great window for high-intensity workouts and social activities. Ensure adequate hydration."
          }
        }
      }
    };
  }

  getDailyRecommendations(query: Record<string, string>) {
    return {
      statusCode: 200,
      body: {
        "status": "success",
        "data": {
          "date": query.date || "2026-07-02",
          "user_context": {
            "health_goals": ["PCOS_management", "insulin_sensitivity"],
            "current_phase": "luteal"
          },
          "nutritional_guidelines": {
            "macro_targets": {
              "carbohydrates": "35%",
              "protein": "30%",
              "fat": "35%"
            },
            "seed_cycling": {
              "seeds": ["sesame", "sunflower"],
              "daily_amount_tablespoon": 1,
              "purpose": "Supports progesterone production and detoxification of excess estrogen."
            },
            "micronutrient_focus": [
              {
                "nutrient": "Magnesium",
                "target_mg": 400,
                "reason": "Reduces pre-menstrual cramping and regulates stress hormones."
              },
              {
                "nutrient": "Inositol",
                "target_g": 4,
                "reason": "Promotes insulin sensitivity and hormone balance for PCOS."
              }
            ]
          },
          "dietitian_tip": "Focus on warm, grounding foods. Keep raw vegetable intake lower during the late luteal phase to aid digestion."
        }
      }
    };
  }

  exportHealthData(body: any) {
    return {
      statusCode: 202,
      body: {
        "status": "pending",
        "data": {
          "job_id": "export_job_f59c82a1-c89e-4e33-8a3c-b26a1b2c4d5e",
          "status": "processing",
          "estimated_duration_seconds": 45,
          "notification_method": "in_app_push",
          "download_expires_in_minutes": 15
        }
      }
    };
  }

  getRecipesPhaseMatch(query: Record<string, string>) {
    return {
      statusCode: 200,
      body: {
        "status": "success",
        "results_count": 1,
        "data": [
          {
            "recipe_id": "recipe_pcos_lut_092",
            "title": "Avocado & Salmon Seed-Cycling Bowl",
            "prep_time_minutes": 15,
            "difficulty": "easy",
            "nutritional_info": {
              "calories": 520,
              "protein_g": 38,
              "net_carbs_g": 12,
              "healthy_fats_g": 34
            },
            "hormonal_benefits": {
              "phase": query.phase || "luteal",
              "mechanisms": [
                "B6 from salmon supports progesterone synthesis.",
                "Healthy fats from avocado keep blood sugar stable, crucial for PCOS."
              ]
            },
            "ingredients": [
              "150g grilled wild-caught salmon",
              "1/2 medium avocado, sliced",
              "1 cup raw baby spinach",
              "1 tbsp ground sunflower seeds",
              "1 tbsp sesame seeds",
              "1 tbsp olive oil & lemon dressing"
            ],
            "instructions": [
              "Place spinach in a wide bowl.",
              "Arrange sliced avocado and grilled salmon on top.",
              "Sprinkle ground sunflower and sesame seeds over the dish.",
              "Drizzle with olive oil and lemon dressing. Serve immediately."
            ]
          }
        ]
      }
    };
  }
}
