const ONE_DIE_LIAR_POLICY = {
  "averagePositiveRegret": [
    0.011446044068636599,
    0.0031764250663055636
  ],
  "algorithm": {
    "algorithm_id": "root_chance_sampling_cfr",
    "averaging_rule": "uniform_iteration_weighting",
    "parameters": {},
    "seed": 20260908,
    "traversal": "root_chance_sampling",
    "update_schedule": "alternating_players"
  },
  "certification": {
    "exploitability": 0.0023538635972168154,
    "failures": [],
    "passed": true
  },
  "game": "one_die_stepwise_liars_dice",
  "iterations": 20000,
  "promotion": {
    "evaluator_id": "one_die_liar_exhaustive_best_response_v1",
    "level": "independently_checked",
    "maximum_exploitability": 0.01,
    "profile_fingerprint": "34defb06eabf05c43e0a0bf913a88021b24885b16166417639ea157cfd788c7b"
  },
  "policy": [
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0257840147498965
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.9742159852501034
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.013233212727092115
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9867667872729079
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0067053395481947
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9932946604518053
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8150754900800478
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.18492450991995232
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.7425864331107725
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.25741356688922745
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 4.7371459821361676e-05
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9999526285401786
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 2.3686851991438242e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9999763131480085
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9728867369529584
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.02711326304704163
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.01103808451368467
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.9889619154863154
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.004896864711121885
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.9951031352888781
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.020616808407191357
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9793831915928086
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.010525404450561096
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.989474595549439
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.39452561156784827
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.6054743884321516
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.47870360112787624
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5212963988721238
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 8.695429729447431e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9999130457027054
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9960940359949159
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.0039059640050841545
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.06369185350808267
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.9363081464919173
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.002972294168072886
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.9970277058319271
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9826992172269231
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.017300782773076933
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.004166331041980829
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.9958336689580193
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0020918809896939058
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.9979081190103061
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [],
      "die": 1,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 0.0009784973173112288
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.5325904955732409
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.0012237388427922984
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.29014769881752756
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 5.0459178524573765e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.17500911027060348
        }
      ],
      "player": 0,
      "visits": 3303
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9896221460198168
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.010377853980183212
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.20440344960194895
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.7955965503980511
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9992310796292176
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.0007689203707824144
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9616007277863572
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.0383992722136427
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8572760165090195
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.14272398349098037
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9395392001665431
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.06046079983345697
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [],
      "die": 2,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 5.072022722661796e-05
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.9986409937767741
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.0006604321423648988
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.0001776864195702024
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.00041944720683757066
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 5.072022722661796e-05
        }
      ],
      "player": 0,
      "visits": 3286
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.146902036259307
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.8530979637406929
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0860991600631456
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9139008399368543
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.047105307436359614
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9528946925636405
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9752830465926781
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.024716953407321877
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.4954918493018117
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.5045081506981882
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.49106426587568613
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5089357341243138
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5175576866098602
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.48244231339013977
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.99830462405041
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.0016953759495900078
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5210745409706917
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.4789254590293082
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9923350167264617
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.007664983273538226
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.13639631452478493
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.863603685475215
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.921030724614306
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.07896927538569393
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.2772670613898411
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.722732938610159
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8081815241996335
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.1918184758003665
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9879346021336176
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.012065397866382402
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [],
      "die": 3,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 0.000169032021778522
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 5.0114140580276974e-05
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.9974511992243501
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.00018205145995920787
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 8.955679072668317e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.0020580463626051647
        }
      ],
      "player": 0,
      "visits": 3356
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.38781671302390064
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.6121832869760993
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.2026187593993263
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.7973812406006737
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.6165460547049042
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.38345394529509574
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8343313108350859
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.16566868916491412
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.009023113282414983
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.990976886717585
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.06714500077185626
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9328549992281437
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.998960457798669
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.0010395422013309151
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0787148042713659
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9212851957286342
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5554686320585485
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.4445313679414516
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9519492772870202
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.04805072271297989
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9993126908201966
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.0006873091798033761
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9052381042088737
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.09476189579112618
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [],
      "die": 4,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 0.00010003384121938579
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.01441144067621757
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.0003152692708002225
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9850739907759876
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 4.963271788763152e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 4.963271788763152e-05
        }
      ],
      "player": 0,
      "visits": 3358
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9870388986859416
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.012961101314058369
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.016703539897231903
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9832964601027682
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9940383878969922
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.0059616121030078096
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999743761393128
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 2.56238606871523e-05
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9895206783572895
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.010479321642710553
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [],
      "die": 5,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 5.090612909794339e-05
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.0019638041499886907
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.0021710103435914336
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 5.090612909794339e-05
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9933344884962536
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.002428884751970269
        }
      ],
      "player": 0,
      "visits": 3274
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999756489553402
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 2.4351044659815906e-05
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [],
      "die": 6,
      "distribution": [
        {
          "action": [
            1,
            1
          ],
          "probability": 4.8690232739312485e-05
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 4.8690232739312485e-05
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 4.8690232739312485e-05
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 4.8690232739312485e-05
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 4.8690232739312485e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9997565488363034
        }
      ],
      "player": 0,
      "visits": 3423
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0005204460966542751
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9994795539033458
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0002603585509186937
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9997396414490813
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00013021317757357044
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.9998697868224264
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 6.51150676266488e-05
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.9999348849323734
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 3.2559653937392434e-05
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.9999674403460626
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0010398098633392751
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.9989601901366607
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 7.42831674342594e-05
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9999257168325657
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0009286085729143451
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9990713914270857
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00046473584414618733
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.9995352641558538
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0002324759619855307
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.9997675240380145
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00014854426619132502
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.9998514557338086
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.001114247511513891
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9988857524884861
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5046743720095354
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.49532562799046465
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0005630086456916952
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.9994369913543083
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0002816629014945597
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.9997183370985054
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00014854426619132502
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9998514557338086
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00014858841010401187
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.999851411589896
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.000817357705454005
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.999182642294546
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00029708853238265005
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9997029114676174
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.000445632798573975
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.999554367201426
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 1,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00029708853238265005
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9997029114676174
        }
      ],
      "player": 1,
      "visits": 3366
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.999702646446625
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.0002973535533749628
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.3347398274821736
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.6652601725178264
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998882234308103
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.00011177656918965101
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0002973535533749628
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.999702646446625
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9997221857459319
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.00027781425406814785
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.46483387907443396
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.5351661209255659
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998512790005949
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.000148720999405116
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0002973535533749628
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.999702646446625
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.999702646446625
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.0002973535533749628
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0014375387614518386
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.9985624612385482
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9992801958729408
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.0007198041270592199
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 2,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8965754658766031
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.10342453412339692
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0006271558482282847
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9993728441517717
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00031377470975839345
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9996862252902416
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998430634023855
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.00015693659761456373
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.001252740369558409
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.9987472596304416
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0038475233808246915
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9961524766191753
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.3849730038265507
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.6150269961734492
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998720058404337
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.00012799415956630937
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0015393842301181146
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.998460615769882
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.06545764774982393
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9345423522501761
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9997903850371035
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.00020961496289645439
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0007829627309740056
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.999217037269026
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 8.826775388313685e-05
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9999117322461168
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.11296855699919069
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.8870314430008093
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9993736298152208
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.0006263701847792045
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 3,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9387709819387762
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.061229018061223814
        }
      ],
      "player": 1,
      "visits": 3193
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.012243817479250798
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9877561825207491
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0061977933906749395
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9938022066093251
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.996881777204027
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.0031182227959730057
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9939284958739606
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.006071504126039397
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 7.470934423689994e-05
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9999252906557631
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9918253606579192
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.008174639342080897
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9977150390673682
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.002284960932631725
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.004965321231878913
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.995034678768121
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.023609568620045124
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9763904313799548
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999618462971193
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 3.8153702880687984e-05
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.002247240326082453
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9977527596739176
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999256505576208
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 7.434944237918216e-05
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0001486767766874814
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9998513232233125
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9993345563413507
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.0006654436586493442
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.8882874795221198
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.11171252047788022
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9996883216140316
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.00031167838596837463
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 4,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.761490075377621
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.2385099246223789
        }
      ],
      "player": 1,
      "visits": 3363
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 8.648039706079781e-05
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.9999135196029392
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 4.324393828335212e-05
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9999567560617166
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999783770957988
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 2.1622904201210844e-05
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.13629263809323003
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.86370736190677
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.004877908978635534
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9951220910213645
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.7044825768973805
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.2955174231026196
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999017263056658
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 9.827369433424061e-05
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.3538586064062971
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.6461413935937029
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00020575169080745757
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9997942483091925
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998971029833611
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.00010289701663888129
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.636971364323173
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.3630286356768269
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999252950844165
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 7.470491558344539e-05
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00014938751120406333
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.9998506124887959
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999252950844165
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 7.470491558344539e-05
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00014938751120406333
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9998506124887959
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9986156897563472
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 0.0013843102436527643
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 5,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9460426187377347
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.053957381262265375
        }
      ],
      "player": 1,
      "visits": 3347
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9998515439429929
        },
        {
          "action": [
            1,
            2
          ],
          "probability": 0.0001484560570071259
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.3369036629713911
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.6630963370286088
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 5.612631854647997e-05
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9999438736814535
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999719352655565
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 2.806473444346528e-05
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0027713559474478464
        },
        {
          "action": [
            1,
            3
          ],
          "probability": 0.9972286440525522
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.013415572688597437
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9865844273114026
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.999918902228223
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 8.10977717770437e-05
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          3
        ],
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5361316383334692
        },
        {
          "action": [
            1,
            4
          ],
          "probability": 0.4638683616665307
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.00011540912593246528
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9998845908740676
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999422887766319
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 5.7711223368078045e-05
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          4
        ],
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.35682704548857075
        },
        {
          "action": [
            1,
            5
          ],
          "probability": 0.6431729545114293
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999257159703699
        },
        {
          "action": [
            2,
            2
          ],
          "probability": 7.428402963004233e-05
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            4
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          5
        ],
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            6
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          5
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0007538784144893113
        },
        {
          "action": [
            1,
            6
          ],
          "probability": 0.9992461215855107
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.9999257609502599
        },
        {
          "action": [
            2,
            3
          ],
          "probability": 7.423904974016333e-05
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.5
        },
        {
          "action": [
            2,
            5
          ],
          "probability": 0.5
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          6
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 1.0
        }
      ],
      "player": 1,
      "visits": 3368
    },
    {
      "bids": [
        [
          1,
          6
        ]
      ],
      "die": 6,
      "distribution": [
        {
          "action": "challenge",
          "probability": 0.0001484560570071259
        },
        {
          "action": [
            2,
            1
          ],
          "probability": 0.9998515439429929
        }
      ],
      "player": 1,
      "visits": 3368
    }
  ],
  "schemaVersion": 1
};
const sessions = new Map();
const MAX_SESSIONS = 256;
function storeSession(sessionId, session) {
  while (sessions.size >= MAX_SESSIONS) sessions.delete(sessions.keys().next().value);
  sessions.set(sessionId, session);
}
const GAMES = [
  ["cases", "命运之箱", "从 26 个密封箱中保留一个，在不断缩小的风险中与银行家谈判。", "单人 · 决策与风险", true],
  ["blackjack", "21 点策略实验室", "在透明规则下对抗庄家，比较自己的决策与规则限定的最优基础策略。", "单人 · 概率决策与策略审计", true],
  ["restricted-rps", "限定猜拳实验室", "固定库存让每次出拳都消耗未来选择；对抗从每个剩余状态逆推求得的 GTO AI。", "单人 · 资源约束与机制设计", true],
  ["mastermind", "猜数字 · 密码破解", "从 5,040 个隐藏密码中推理答案，并比较自己的步数与 minimax 信息策略。", "单人 · 信息集搜索", true],
  ["guess-who", "猜猜我是谁", "通过公开的是非问题缩小 24 人候选集合，并与精确最优提问策略比较步数。", "单人 · 身份推理与信息分割", true],
  ["hidden-pursuit", "隐形追踪", "控制两名侦探围捕隐藏移动的目标；交通信号公开，但位置只会间歇暴露。", "单人 · 隐藏移动与信念追踪", true],
  ["battleship", "海战棋", "部署自己的舰队，在未知海域中搜索敌舰，并对抗概率热力图 AI。", "单人 · 隐藏部署与概率搜索", true],
  ["e-card", "E-Card 皇帝牌", "皇帝、市民与奴隶构成不对称循环；用隐藏出牌和高额弱者收益击败策略型 AI。", "单人 · 非对称混合策略", true],
  ["pirates", "海盗议会", "亲自分配 100 枚金币，面对会做逆向归纳的理性海盗投票。", "单人 · 人机投票", true],
  ["love-letter", "情书决斗", "读取公开弃牌与隐藏手牌，在保护、换牌、试探和点杀之间先赢得四轮。", "单人 · 手牌推断与风险控制", true],
  ["investment", "Kelly 生存投资赛", "在赔率与胜率之间选择并管理虚拟仓位；资金最低者会在淘汰点离场。", "单人 · 增长率、风险与相对排名", true],
  ["kuhn-poker", "库恩扑克", "只用三张牌与策略型 AI 对决：读取下注信号，决定诈唬、跟注或弃牌。", "单人 · 隐藏手牌与诈唬", true],
  ["liars-dice", "骗子骰子", "隐藏手牌、公开叫价与质疑概率；判断何时加注，何时抓住 AI 的虚张声势。", "单人 · 隐藏骰子与公开信号", true],
  ["goofspiel", "秘密竞价", "用 13 张牌秘密竞价，同价时奖分滚入下一轮。", "单人 · 同时行动与秘密竞价", true],
  ["worm", "移动虫穴", "虫子每次失手后必向相邻洞移动；找出能保证抓住它的检查节奏。", "单人 · 隐藏状态追踪", true],
  ["auction", "百元全支付拍卖", "用公开价格争夺主导权，并观察联盟与背叛。", "本地多人 · 即将开放", false],
].map(([id, title, summary, playerMode, available]) => ({ id, title, summary, playerMode, available }));

const SECURITY_HEADERS = {
  "content-security-policy": "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; object-src 'none'; frame-ancestors 'none'",
  "cross-origin-opener-policy": "same-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
};
const responseHeaders = (headers = {}) => ({ ...SECURITY_HEADERS, ...headers });
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: responseHeaders({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }),
});
const randomChoice = (items) => items[Math.floor(Math.random() * items.length)];
const boundedInteger = (value, fallback, minimum, maximum, label) => { const number=Number(value??fallback); if(!Number.isInteger(number)||number<minimum||number>maximum)throw new Error(`${label} must be a whole number from ${minimum} to ${maximum}`); return number; };
const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
const sample = (distribution) => {
  let target = Math.random();
  for (const [key, probability] of Object.entries(distribution)) {
    target -= probability;
    if (target <= 0) return key;
  }
  return Object.keys(distribution).at(-1);
};

class CaseSession {
  constructor(options) {
    this.prizes = [0.01,1,5,10,25,50,75,100,200,300,400,500,750,1000,5000,10000,25000,50000,75000,100000,200000,300000,400000,500000,750000,1000000];
    this.schedule = [6,5,4,3,2,1,1,1,1,1];
    this.values = Object.fromEntries(shuffle(this.prizes).map((v, i) => [i + 1, v]));
    this.riskTolerance = Number(options.riskTolerance ?? 100000); if(!Number.isFinite(this.riskTolerance)||this.riskTolerance<=0)throw new Error("risk tolerance must be positive");
    this.chosen = null; this.opened = {}; this.round = 0; this.openedRound = 0;
    this.phase = "choose"; this.offer = null; this.counterCeiling = null; this.counterUsed = false; this.payout = null; this.history = []; this.result = null;
  }
  remaining() { return Object.entries(this.values).filter(([id]) => !(id in this.opened)).map(([,v]) => v); }
  act(action, payload) {
    const id = Number(payload.caseId);
    if (action === "choose_case" && this.phase === "choose" && this.values[id] != null) {
      this.chosen = id; this.phase = "opening"; this.history.push({kind:"choose", caseId:id});
    } else if (action === "open_case" && this.phase === "opening" && this.values[id] != null && id !== this.chosen && !(id in this.opened)) {
      const value = this.values[id]; this.opened[id] = value; this.openedRound += 1;
      this.history.push({kind:"reveal", caseId:id, value});
      if (this.openedRound === this.schedule[this.round]) {
        const values = this.remaining(); const mean = values.reduce((a,b)=>a+b,0) / values.length;
        const multipliers = [.48,.52,.58,.64,.70,.76,.82,.86,.90,.94];
        this.offer = Math.min(Math.round(mean * multipliers[Math.min(this.round,multipliers.length-1)] * 100) / 100, Math.max(0,Math.round((mean-.01)*100)/100));
        this.counterCeiling = Math.min(mean*.97,this.offer*(1.02+Math.random()*.06));
        this.phase = "offer"; this.history.push({kind:"offer", round:this.round+1, value:this.offer});
      }
    } else if (action === "deal" && this.phase === "offer") {
      this.payout = this.offer; this.phase = "finished"; this.result={kind:"deal",payout:this.payout,offer:this.offer}; this.history.push({kind:"deal", value:this.payout});
    } else if (action === "no_deal" && this.phase === "offer") {
      this.history.push({kind:"no_deal", round:this.round+1});
      if (this.remaining().length === 1) { this.payout = this.values[this.chosen]; this.phase = "finished"; this.result={kind:"kept_case",payout:this.payout,chosenCase:this.chosen}; this.history.push({kind:"case_payout",caseId:this.chosen,value:this.payout}); }
      else { this.round += 1; this.openedRound = 0; this.offer = null; this.counterCeiling = null; this.phase = "opening"; }
    } else if (action === "counter_offer" && this.phase === "offer" && !this.counterUsed) {
      const amount=Number(payload.amount); if(!Number.isFinite(amount)||amount<=this.offer)throw new Error("counter-offer must exceed the banker's offer");
      this.counterUsed=true; const accepted=amount<=this.counterCeiling; this.history.push({kind:"counter_offer",round:this.round+1,value:amount,accepted});
      if(accepted){this.payout=Math.round(amount*100)/100;this.phase="finished";this.result={kind:"counter_deal",payout:this.payout,offer:this.offer,counterOffer:this.payout};this.history.push({kind:"counter_deal",value:this.payout});}
      else {this.history.push({kind:"counter_rejected",round:this.round+1});if(this.remaining().length===1){this.payout=this.values[this.chosen];this.phase="finished";this.result={kind:"kept_case",payout:this.payout,chosenCase:this.chosen};this.history.push({kind:"case_payout",caseId:this.chosen,value:this.payout});}else{this.round+=1;this.openedRound=0;this.offer=null;this.counterCeiling=null;this.phase="opening";}}
    } else throw new Error("illegal case-game action");
  }
  snapshot() {
    const remaining = this.remaining(); let metrics = null;
    if (this.phase === "offer") {
      const mean = remaining.reduce((a,b)=>a+b,0)/remaining.length;
      const sd = Math.sqrt(remaining.reduce((a,b)=>a+(b-mean)**2,0)/remaining.length);
      const certaintyEquivalent=mean-sd*sd/(2*this.riskTolerance);
      metrics = {expectedValue:mean, standardDeviation:sd, certaintyEquivalent, riskAdjustedValue:Math.max(0,certaintyEquivalent), offerRatio:this.offer/mean, chanceToBeatOffer:remaining.filter(v=>v>this.offer).length/remaining.length, reservationRecommendation:this.offer >= certaintyEquivalent ? "deal" : "no_deal"};
    }
    const target = ["opening","offer"].includes(this.phase) ? this.schedule[this.round] : 0;
    return {gameId:"cases", phase:this.phase, round:this.round+1, chosenCase:this.chosen,
      cases:Object.keys(this.values).map(Number).map(id=>({id,status:id===this.chosen?"chosen":id in this.opened?"opened":"closed", ...((id in this.opened || (this.phase==="finished"&&id===this.chosen))?{value:this.values[id]}:{})})),
      prizeBoard:this.prizes.map(value=>({value,remaining:remaining.includes(value)})), openTarget:target, openedThisRound:this.openedRound, opensRemaining:Math.max(0,target-this.openedRound), offer:this.offer, counterOfferUsed:this.counterUsed,counterOfferAvailable:this.phase==="offer"&&!this.counterUsed,suggestedCounterOffer:metrics&&!this.counterUsed?Math.round(Math.min(metrics.expectedValue*.95,this.offer*1.05)*100)/100:null,isFinalOffer:this.phase==="offer"&&remaining.length===1, metrics, payout:this.payout, result:this.result, history:this.history, riskTolerance:this.riskTolerance,legalActions:{choose:["choose_case"],opening:["open_case"],offer:["deal","no_deal",...(this.counterUsed?[]:["counter_offer"])],finished:[]}[this.phase]};
  }
}

const afterMiss = (positions, checked, count) => [...new Set(positions.filter(p=>p!==checked).flatMap(p=>[p>1?p-1:null,p<count?p+1:null]).filter(Boolean))].sort((a,b)=>a-b);
function wormStrategy(count) {
  const start = Array.from({length:count},(_,i)=>i+1); const queue = [[start,[]]]; const seen = new Set([start.join(",")]);
  while (queue.length) { const [belief,prefix] = queue.shift(); for (let h=1;h<=count;h+=1) {
    const path=[...prefix,h]; if (belief.every(p=>p===h)) return path;
    const next=afterMiss(belief,h,count), key=next.join(","); if(!seen.has(key)){seen.add(key);queue.push([next,path]);}
  }} throw new Error("no capture strategy");
}
class WormSession {
  constructor(options){this.count=boundedInteger(options.holes,5,2,12,"holes");this.positions=Array.from({length:this.count},(_,i)=>i+1);this.strategy=wormStrategy(this.count);this.turn=0;this.phase="playing";this.history=[];this.followed=true;this.caught=null;}
  act(action,payload){if(action!=="check_hole"||this.phase!=="playing")throw new Error("illegal worm action");const hole=boundedInteger(payload.holeId,0,1,this.count,"hole");this.followed=this.followed&&hole===this.strategy[this.turn];this.turn+=1;if(this.positions.every(p=>p===hole)){this.phase="finished";this.caught=hole;this.positions=[hole];this.history.push({turn:this.turn,holeId:hole,result:"caught",guaranteed:true});}else{this.history.push({turn:this.turn,holeId:hole,result:"miss"});this.positions=afterMiss(this.positions,hole,this.count);}}
  snapshot(){return{gameId:"worm",mode:"adversarial",phase:this.phase,turn:this.turn,holes:Array.from({length:this.count},(_,i)=>({id:i+1,possible:this.positions.includes(i+1),worm:this.caught===i+1})),possiblePositions:this.positions,strategy:this.strategy,followedStrategy:this.followed,suggestedHole:this.phase==="playing"&&this.followed?this.strategy[this.turn]??null:null,history:this.history,legalActions:this.phase==="playing"?["check_hole"]:[]};}
}

function pirateSolution(count,gold){const names=Array.from({length:count},(_,i)=>String.fromCharCode(65+i));const rounds=[];for(let active=1;active<=count;active+=1){const activeNames=names.slice(count-active),previous=rounds.at(-1),required=Math.ceil(active/2),candidates=[];for(let i=1;i<active;i+=1){const alive=previous.alive[i-1],outside=previous.allocation[i-1];candidates.push({cost:alive?outside+1:0,index:i});}candidates.sort((a,b)=>a.cost-b.cost||a.index-b.index);const chosen=candidates.slice(0,Math.max(0,required-1)),affordable=chosen.length===Math.max(0,required-1)&&chosen.reduce((a,b)=>a+b.cost,0)<=gold;let allocation,alive;if(affordable){allocation=Array(active).fill(0);chosen.forEach(x=>allocation[x.index]=x.cost);allocation[0]=gold-allocation.reduce((a,b)=>a+b,0);alive=Array(active).fill(true);}else{allocation=[0,...(previous?.allocation||[])];alive=[false,...(previous?.alive||[])];}rounds.push({names:activeNames,allocation,alive});}return{names,rounds,final:rounds.at(-1)};}
class PirateSession {
  constructor(options){this.count=boundedInteger(options.pirates,5,1,12,"pirates");this.gold=boundedInteger(options.gold,100,0,10000,"gold");this.solution=pirateSolution(this.count,this.gold);this.phase="proposing";this.proposal=null;this.votes=[];this.passed=null;this.realized=null;this.alive=null;}
  act(action,payload){if(action!=="submit_proposal"||this.phase!=="proposing")throw new Error("illegal pirate action");if(!Array.isArray(payload.allocation))throw new Error("allocation must be a list");const a=payload.allocation.map(Number);if(a.length!==this.count||a.some(x=>!Number.isInteger(x)||x<0)||a.reduce((x,y)=>x+y,0)!==this.gold)throw new Error("proposal must allocate every coin as whole numbers");const previous=this.solution.rounds.at(-2);this.votes=a.map((offered,i)=>{if(i===0)return{pirate:this.solution.names[i],offered,supports:true,rejectionAlive:false,rejectionGold:0,reasonCode:"proposer"};const rejectionAlive=previous.alive[i-1],rejectionGold=previous.allocation[i-1];const supports=!rejectionAlive||offered>rejectionGold;return{pirate:this.solution.names[i],offered,supports,rejectionAlive,rejectionGold,reasonCode:!rejectionAlive?"survival":offered>rejectionGold?"more_gold":offered===rejectionGold?"equal_rejected":"less_gold"};});this.proposal=a;this.passed=this.votes.filter(v=>v.supports).length>=Math.ceil(this.count/2);this.realized=this.passed?a:[0,...(previous?.allocation||[])];this.alive=this.passed?Array(this.count).fill(true):[false,...(previous?.alive||[])];this.phase="finished";}
  snapshot(){return{gameId:"pirates",phase:this.phase,pirateCount:this.count,totalGold:this.gold,votesRequired:Math.ceil(this.count/2),pirates:this.solution.names.map((name,id)=>({id,name,isProposer:id===0})),proposal:this.proposal,votes:this.votes,yesVotes:this.votes.filter(v=>v.supports).length,passed:this.passed,realizedAllocation:this.realized,realizedAlive:this.alive,optimalAllocation:this.phase==="finished"?this.solution.final.allocation:null,matchesOptimal:this.proposal?this.proposal.every((v,i)=>v===this.solution.final.allocation[i]):null,legalActions:this.phase==="proposing"?["submit_proposal"]:[]};}
}

class PokerSession {
  constructor(options={}){this.mode=String(options.mode||"basic").trim().toLowerCase();if(!["basic","advanced"].includes(this.mode))throw new Error("Kuhn Poker mode must be basic or advanced");this.hand=0;this.playerScore=0;this.aiScore=0;this.start();}
  start(){this.hand+=1;[this.playerCard,this.aiCard]=shuffle(["J","Q","K"]).slice(0,2);this.first=false;this.phase="playing";this.history=[];this.result=null;this.pot=2;this.legal=[];this.aiOpen();}
  aiBet(){return this.aiCard==="K"||(this.aiCard==="J"&&Math.random()<1/3);}
  aiOpen(){const action=this.aiBet()?"bet":"check";this.history.push({actor:"ai",action});if(action==="bet"){this.pot=3;this.legal=["fold","call"];}else this.legal=["check","bet"];}
  finish(winner,stakes,reason){const delta=winner==="player"?stakes:-stakes;this.playerScore+=delta;this.aiScore-=delta;this.result={winner,playerDelta:delta,reason,aiBluffed:this.history.some(x=>x.actor==="ai"&&x.action==="bet")&&this.aiCard==="J"};this.phase="finished";this.legal=["next_hand"];}
  showdown(stakes,reason){this.finish(["J","Q","K"].indexOf(this.playerCard)>["J","Q","K"].indexOf(this.aiCard)?"player":"ai",stakes,reason);}
  act(action){if(action==="next_hand"&&this.phase==="finished"){this.start();return;}if(!this.legal.includes(action))throw new Error("illegal poker action");this.history.push({actor:"player",action});if(action==="fold")return this.finish("ai",1,"player_folded");if(action==="call"){this.pot=4;return this.showdown(2,"bet_called");}if(action==="bet"){this.pot=3;const queenCall=this.mode==="advanced"?2/3:1/3;const call=this.aiCard==="K"||(this.aiCard==="Q"&&Math.random()<queenCall);this.history.push({actor:"ai",action:call?"call":"fold"});return call?this.showdown(2,"bet_called"):this.finish("player",1,"ai_folded");}if(this.history[0].actor==="ai")return this.showdown(1,"both_checked");const bet=this.aiBet();this.history.push({actor:"ai",action:bet?"bet":"check"});if(bet){this.pot=3;this.legal=["fold","call"];}else this.showdown(1,"both_checked");}
  snapshot(){return{gameId:"kuhn-poker",mode:this.mode,phase:this.phase,handNumber:this.hand,playerCard:this.playerCard,aiCard:this.phase==="finished"?this.aiCard:null,playerIsFirst:false,playerSeat:"second",pot:this.pot,playerScore:this.playerScore,aiScore:this.aiScore,legalActions:this.legal,history:this.history,result:this.result,strategyScope:this.mode==="advanced"?"exact_three_card_kuhn_equilibrium_alpha_one_third":"strong_heuristic_exploitable_queen_under_call",strategyEvidence:this.mode==="advanced"?"equilibrium_backed":"strong_heuristic",playerEquilibriumValuePerHand:1/18,aiExploitability:this.mode==="advanced"?0:1/9,informationSet:{privateCard:this.playerCard,publicHistory:this.history,possibleOpponentCards:["J","Q","K"].filter(c=>c!==this.playerCard)}};}
}

class ECardSession {
  constructor(){this.round=0;this.playerScore=0;this.aiScore=0;this.timings={emperor:[],slave:[]};this.roundHistory=[];this.start();}
  timingPolicy(){const timings=this.timings[this.playerRole].slice(-8);if(!timings.length)return["uniform",Array(5).fill(.2)];const counts=Array.from({length:5},(_,index)=>timings.filter(value=>value===index+1).length);let mode,weights;if(this.aiRole==="slave"){mode="chase_player_timing";weights=counts.map(count=>2+3*count);}else{mode="avoid_player_timing";const peak=Math.max(...counts);weights=counts.map(count=>2+3*(peak-count));}const total=weights.reduce((sum,value)=>sum+value,0);return[mode,weights.map(value=>value/total)];}
  sampleDuel(distribution){const draw=Math.random();let cumulative=0;for(let index=0;index<distribution.length;index+=1){cumulative+=distribution[index];if(draw<cumulative)return index+1;}return 5;}
  start(){this.round+=1;this.playerRole=this.round%2?"emperor":"slave";this.aiRole=this.playerRole==="emperor"?"slave":"emperor";this.player=[this.playerRole,"citizen","citizen","citizen","citizen"];this.ai=[this.aiRole,"citizen","citizen","citizen","citizen"];[this.aiPolicyMode,this.aiTimingDistribution]=this.timingPolicy();this.aiCommittedDuel=this.sampleDuel(this.aiTimingDistribution);this.phase="playing";this.history=[];this.last=null;this.result=null;}
  act(action,payload){if(action==="next_round"&&this.phase==="finished"){this.start();return;}const card=payload.card;if(action!=="play_card"||this.phase!=="playing"||!this.player.includes(card))throw new Error("illegal E-Card action");const duel=this.history.length+1,remaining=this.aiTimingDistribution.slice(duel-1).reduce((sum,value)=>sum+value,0),probability=this.aiTimingDistribution[duel-1]/remaining,aiCard=duel===this.aiCommittedDuel?this.aiRole:"citizen";this.player.splice(this.player.indexOf(card),1);this.ai.splice(this.ai.indexOf(aiCard),1);const wins={emperor:"citizen",citizen:"slave",slave:"emperor"};const outcome=card===aiCard?"draw":wins[card]===aiCard?"player":"ai";this.last={duel,playerCard:card,aiCard,outcome,aiSpecialProbability:probability};this.history.push(this.last);if(card===this.playerRole)this.timings[this.playerRole].push(duel);if(outcome!=="draw"){const role=outcome==="player"?this.playerRole:this.aiRole,points=role==="slave"?5:1,playerSpecial=this.history.find(item=>item.playerCard===this.playerRole)?.duel??null;if(outcome==="player")this.playerScore+=points;else this.aiScore+=points;this.result={winner:outcome,winnerRole:role,points,decisiveDuel:duel,aiCommittedDuel:this.aiCommittedDuel,playerSpecialDuel:playerSpecial};this.roundHistory.push({round:this.round,playerRole:this.playerRole,aiPolicyMode:this.aiPolicyMode,aiCommittedDuel:this.aiCommittedDuel,playerSpecialDuel:playerSpecial,winner:outcome,points});this.phase="finished";}}
  snapshot(){const hand=[...new Set(this.player)].map(card=>({card,count:this.player.filter(c=>c===card).length})),next=this.phase==="finished"?1:Math.min(this.history.length+1,5),remaining=this.aiTimingDistribution.slice(next-1).reduce((sum,value)=>sum+value,0),forecast=this.aiTimingDistribution.map((probability,index)=>({duel:index+1,probability:index+1<next?0:probability/remaining}));return{gameId:"e-card",phase:this.phase,roundNumber:this.round,duelNumber:this.history.length+(this.phase==="finished"?0:1),playerRole:this.playerRole,aiRole:this.aiRole,playerHand:hand,opponentCardsLeft:this.ai.length,playerScore:this.playerScore,aiScore:this.aiScore,history:this.history,roundHistory:this.roundHistory,lastReveal:this.last,result:this.result,aiPolicyMode:this.aiPolicyMode,aiTimingForecast:forecast,aiCommittedDuel:this.phase==="finished"?this.aiCommittedDuel:null,strategyScope:"precommitted_timing_with_bounded_cross_round_adaptation",strategyEvidence:"strong_heuristic",legalActions:[this.phase==="playing"?"play_card":"next_round"],informationSet:{privateHand:this.player,publicHistory:this.history,possibleOpponentCards:[...new Set(this.ai)].sort(),opponentCardsLeft:this.ai.length,aiTimingForecast:forecast,observedRoundHistory:this.roundHistory}};}
}

class RPSSession {
  constructor(options){this.copies=boundedInteger(options.copies,3,1,8,"copies");this.moves=["rock","paper","scissors"];this.cache=new Map();this.start();}
  start(){this.player={rock:this.copies,paper:this.copies,scissors:this.copies};this.ai={rock:this.copies,paper:this.copies,scissors:this.copies};this.round=0;this.playerScore=0;this.aiScore=0;this.draws=0;this.phase="playing";this.history=[];this.last=null;}
  payoff(aiMove,playerMove){if(aiMove===playerMove)return 0;return {rock:"scissors",paper:"rock",scissors:"paper"}[aiMove]===playerMove?1:-1;}
  linearSolve(coefficients,values){const size=values.length,augmented=coefficients.map((row,index)=>[...row,values[index]]);for(let column=0;column<size;column+=1){let pivot=column;for(let row=column+1;row<size;row+=1)if(Math.abs(augmented[row][column])>Math.abs(augmented[pivot][column]))pivot=row;if(Math.abs(augmented[pivot][column])<1e-10)return null;[augmented[column],augmented[pivot]]=[augmented[pivot],augmented[column]];const divisor=augmented[column][column];augmented[column]=augmented[column].map(value=>value/divisor);for(let row=0;row<size;row+=1){if(row===column)continue;const factor=augmented[row][column];augmented[row]=augmented[row].map((value,index)=>value-factor*augmented[column][index]);}}return augmented.map((row,index)=>row[size]);}
  combinations(values,size,start=0,prefix=[],result=[]){if(prefix.length===size){result.push([...prefix]);return result;}for(let index=start;index<values.length;index+=1){prefix.push(values[index]);this.combinations(values,size,index+1,prefix,result);prefix.pop();}return result;}
  solveMatrix(matrix){const rows=matrix.length,columns=matrix[0].length,tolerance=1e-7;for(let size=1;size<=Math.min(rows,columns);size+=1){for(const rowSupport of this.combinations(Array.from({length:rows},(_,index)=>index),size)){for(const columnSupport of this.combinations(Array.from({length:columns},(_,index)=>index),size)){const rowSystem=[[...Array(size).fill(1),0],...columnSupport.map(column=>[...rowSupport.map(row=>matrix[row][column]),-1])];const columnSystem=[[...Array(size).fill(1),0],...rowSupport.map(row=>[...columnSupport.map(column=>matrix[row][column]),-1])];const rowSolution=this.linearSolve(rowSystem,[1,...Array(size).fill(0)]),columnSolution=this.linearSolve(columnSystem,[1,...Array(size).fill(0)]);if(!rowSolution||!columnSolution)continue;const rowProbabilities=rowSolution.slice(0,size),columnProbabilities=columnSolution.slice(0,size),value=(rowSolution[size]+columnSolution[size])/2;if(Math.min(...rowProbabilities,...columnProbabilities)<-tolerance)continue;const rowMix=Array(rows).fill(0),columnMix=Array(columns).fill(0);rowSupport.forEach((index,local)=>rowMix[index]=Math.max(0,rowProbabilities[local]));columnSupport.forEach((index,local)=>columnMix[index]=Math.max(0,columnProbabilities[local]));const guaranteed=Array.from({length:columns},(_,column)=>rowMix.reduce((total,probability,row)=>total+probability*matrix[row][column],0));const capped=Array.from({length:rows},(_,row)=>columnMix.reduce((total,probability,column)=>total+probability*matrix[row][column],0));if(Math.min(...guaranteed)<value-tolerance||Math.max(...capped)>value+tolerance)continue;return[value,rowMix,columnMix];}}}throw new Error("unable to solve restricted RPS matrix game");}
  solveMinimax(aiCounts,playerCounts){const key=`${aiCounts.join(",")}|${playerCounts.join(",")}`;if(this.cache.has(key))return this.cache.get(key);if(aiCounts.reduce((a,b)=>a+b,0)===0){const result=[0,[0,0,0],[0,0,0]];this.cache.set(key,result);return result;}const aiActions=aiCounts.map((count,index)=>count?index:null).filter(index=>index!==null),playerActions=playerCounts.map((count,index)=>count?index:null).filter(index=>index!==null);const matrix=aiActions.map(aiIndex=>playerActions.map(playerIndex=>{const nextAi=[...aiCounts],nextPlayer=[...playerCounts];nextAi[aiIndex]-=1;nextPlayer[playerIndex]-=1;return this.payoff(this.moves[aiIndex],this.moves[playerIndex])+this.solveMinimax(nextAi,nextPlayer)[0];}));const[value,rowMix,columnMix]=this.solveMatrix(matrix),aiFull=[0,0,0],playerFull=[0,0,0];aiActions.forEach((index,local)=>aiFull[index]=rowMix[local]);playerActions.forEach((index,local)=>playerFull[index]=columnMix[local]);const result=[value,aiFull,playerFull];this.cache.set(key,result);return result;}
  strategy(){const aiCounts=this.moves.map(move=>this.ai[move]),playerCounts=this.moves.map(move=>this.player[move]),[value,aiMix,playerMix]=this.solveMinimax(aiCounts,playerCounts),equilibrium=Object.fromEntries(this.moves.map((move,index)=>[move,aiMix[index]]));return{equilibriumDistribution:equilibrium,playerMinimaxDistribution:Object.fromEntries(this.moves.map((move,index)=>[move,playerMix[index]])),minimaxValue:value,finalDistribution:{...equilibrium},exploitWeight:0,policy:"subgame_perfect_minimax"};}
  act(action,payload){if(action==="new_match"&&this.phase==="finished"){this.start();return;}const move=payload.move;if(action!=="play_move"||this.phase!=="playing"||!this.player[move])throw new Error("illegal RPS action");const analysis=this.strategy(),aiMove=sample(analysis.finalDistribution);this.player[move]-=1;this.ai[aiMove]-=1;this.round+=1;const outcome=move===aiMove?"draw":this.payoff(move,aiMove)>0?"player":"ai";if(outcome==="draw")this.draws+=1;else if(outcome==="player")this.playerScore+=1;else this.aiScore+=1;this.history.push({round:this.round,playerMove:move,aiMove,outcome,analysis});this.last=analysis;if(Object.values(this.player).every(value=>value===0))this.phase="finished";}
  review(){if(this.phase!=="finished")return null;const probabilities=this.history.map(item=>item.analysis.playerMinimaxDistribution[item.playerMove]),counts=Object.fromEntries(this.moves.map(move=>[move,this.history.filter(item=>item.playerMove===move).length])),peak=Math.max(...Object.values(counts));return{scoreDifference:this.playerScore-this.aiScore,equilibriumSupportedRounds:probabilities.filter(value=>value>1e-9).length,averageChosenProbability:probabilities.reduce((a,b)=>a+b,0)/probabilities.length,mostUsedMoves:this.moves.filter(move=>counts[move]===peak),moveCounts:counts,maxExploitWeight:0};}
  snapshot(){const aiCounts=this.moves.map(move=>this.ai[move]),playerCounts=this.moves.map(move=>this.player[move]),playerMix=this.solveMinimax(aiCounts,playerCounts)[2];return{gameId:"restricted-rps",phase:this.phase,roundNumber:this.round,roundsTotal:this.copies*3,playerInventory:this.player,aiInventory:this.ai,playerScore:this.playerScore,aiScore:this.aiScore,draws:this.draws,history:this.history,lastAnalysis:this.last,postMatchReview:this.review(),equilibriumRecommendation:Object.fromEntries(this.moves.map((move,index)=>[move,playerMix[index]])),strategyScope:"finite_inventory_rps_backward_induction_minimax",strategyEvidence:"equilibrium_backed",aiExploitability:0,legalActions:[this.phase==="playing"?"play_move":"new_match"],informationSet:{privateChoice:null,publicHistory:this.history,knownInventories:{player:this.player,ai:this.ai}}};}
}

class BlackjackSession {
  constructor(){this.bankroll=0;this.wins=0;this.losses=0;this.pushes=0;this.decisions=0;this.matches=0;this.practiceDecisions=0;this.practiceMatches=0;this.round=0;this.buildShoe();this.start();}
  buildShoe(){this.shoe=shuffle(["A","2","3","4","5","6","7","8","9","10","J","Q","K"].flatMap(r=>Array(24).fill(r)));}
  draw(){return this.shoe.pop();}
  value(cards){let total=0,aces=0;for(const c of cards){if(c==="A"){total+=11;aces+=1;}else total+=["10","J","Q","K"].includes(c)?10:Number(c);}while(total>21&&aces){total-=10;aces-=1;}return[total,aces>0];}
  start(){if(this.shoe.length<52)this.buildShoe();this.round+=1;this.multiplier=1;this.player=[this.draw(),this.draw()];this.dealer=[this.draw(),this.draw()];this.phase="player_turn";this.history=[];this.result=null;const pb=this.player.length===2&&this.value(this.player)[0]===21,db=this.value(this.dealer)[0]===21;if(pb||db)this.finish(pb&&db?"push":pb?"player":"dealer",pb&&!db?1.5:db&&!pb?-1:0,pb&&db?"both_blackjack":pb?"player_blackjack":"dealer_blackjack");}
  dealerValue(c){return c==="A"?11:["10","J","Q","K"].includes(c)?10:Number(c);}
  recommendation(){const [total,soft]=this.value(this.player),d=this.dealerValue(this.dealer[0]),canDouble=this.player.length===2;let r;if(soft){if(total>=19)r="stand";else if(total===18)r=d>=3&&d<=6?"double":[2,7,8].includes(d)?"stand":"hit";else if(total===17)r=d>=3&&d<=6?"double":"hit";else if([15,16].includes(total))r=d>=4&&d<=6?"double":"hit";else if([13,14].includes(total))r=d>=5&&d<=6?"double":"hit";else r="hit";}else{if(total>=17)r="stand";else if(total>=13)r=d>=2&&d<=6?"stand":"hit";else if(total===12)r=d>=4&&d<=6?"stand":"hit";else if(total===11)r=d<=10?"double":"hit";else if(total===10)r=d>=2&&d<=9?"double":"hit";else if(total===9)r=d>=3&&d<=6?"double":"hit";else r="hit";}return r==="double"&&!canDouble?"hit":r;}
  finish(winner,delta,reason){this.phase="finished";this.bankroll+=delta;if(winner==="player")this.wins+=1;else if(winner==="dealer")this.losses+=1;else this.pushes+=1;this.result={winner,delta,reason};}
  resolve(){while(this.value(this.dealer)[0]<17){const card=this.draw();this.dealer.push(card);this.history.push({actor:"dealer",action:"hit",card,total:this.value(this.dealer)[0]});}const p=this.value(this.player)[0],d=this.value(this.dealer)[0],stake=this.multiplier;if(d>21||p>d)this.finish("player",stake,d>21?"dealer_bust":"higher_total");else if(p<d)this.finish("dealer",-stake,"lower_total");else this.finish("push",0,"equal_total");}
  act(action,payload={}){if(action==="new_round"&&this.phase==="finished"){this.start();return;}if(this.phase!=="player_turn")throw new Error("illegal blackjack action");const usedAi=action==="ai_play",actual=usedAi?this.recommendation():action,legal=["hit","stand",...(this.player.length===2?["double"]:[])];if(!legal.includes(actual))throw new Error("illegal blackjack action");const recommended=this.recommendation(),matched=actual===recommended,practiceAssessed=!usedAi&&payload.practice===true;this.decisions+=1;if(matched)this.matches+=1;if(practiceAssessed){this.practiceDecisions+=1;if(matched)this.practiceMatches+=1;}this.history.push({actor:usedAi?"ai":"player",action:actual,recommended,matched,practiceAssessed,totalBefore:this.value(this.player)[0]});if(actual==="hit"){this.player.push(this.draw());const total=this.value(this.player)[0];if(total>21)this.finish("dealer",-this.multiplier,"player_bust");else if(total===21)this.resolve();}else if(actual==="double"){this.multiplier=2;this.player.push(this.draw());if(this.value(this.player)[0]>21)this.finish("dealer",-2,"player_bust");else this.resolve();}else this.resolve();}
  snapshot(){const[pTotal,pSoft]=this.value(this.player),finished=this.phase==="finished";return{gameId:"blackjack",phase:this.phase,roundNumber:this.round,playerHand:this.player,playerTotal:pTotal,playerSoft:pSoft,dealerHand:finished?this.dealer:[this.dealer[0]],dealerTotal:finished?this.value(this.dealer)[0]:null,dealerHoleHidden:!finished,shoeRemaining:this.shoe.length,betMultiplier:this.multiplier,bankroll:this.bankroll,wins:this.wins,losses:this.losses,pushes:this.pushes,legalActions:this.phase==="player_turn"?["hit","stand",...(this.player.length===2?["double"]:[])]:["new_round"],recommendation:this.phase==="player_turn"?this.recommendation():null,strategyAccuracy:this.decisions?this.matches/this.decisions:null,decisions:this.decisions,practiceAccuracy:this.practiceDecisions?this.practiceMatches/this.practiceDecisions:null,practiceDecisions:this.practiceDecisions,history:this.history,result:this.result,rules:{decks:6,dealerStandsSoft17:true,blackjackPayout:1.5,split:false,surrender:false,insurance:false},strategyScope:"six_deck_s17_no_split_no_surrender_no_counting",informationSet:{privateHand:this.player,publicDealerUpcard:this.dealer[0],hiddenDealerHole:finished?this.dealer[1]:true,shoeRemaining:this.shoe.length}};}
}

const liarPolicyKey=(player,die,bids)=>`${player}|${die}|${bids.map(bid=>bid.join("x")).join(",")}`;
const ONE_DIE_LIAR_POLICY_MAP=new Map(ONE_DIE_LIAR_POLICY.policy.map(record=>[liarPolicyKey(record.player,record.die,record.bids),record.distribution]));
class LiarDiceSession {
  constructor(options={}){this.mode=String(options.mode||"heuristic").trim().toLowerCase();if(!["heuristic","epsilon-gto"].includes(this.mode))throw new Error("Liar's Dice mode must be heuristic or epsilon-gto");const fallback=this.mode==="epsilon-gto"?1:5;this.dicePerPlayer=boundedInteger(options.dice,fallback,this.mode==="epsilon-gto"?1:2,this.mode==="epsilon-gto"?1:8,"dice");this.playerScore=0;this.aiScore=0;this.round=0;this.start();}
  roll(count){return Array.from({length:count},()=>1+Math.floor(Math.random()*6)).sort((a,b)=>a-b);}
  start(){this.round+=1;this.player=this.roll(this.dicePerPlayer);this.ai=this.roll(this.dicePerPlayer);this.bid=null;this.bidHistory=[];this.phase="bidding";this.turn="player";this.history=[];this.result=null;}
  higher(candidate){return !this.bid||candidate[0]>this.bid[0]||(candidate[0]===this.bid[0]&&candidate[1]>this.bid[1]);}
  validate(quantity,face){if(!Number.isInteger(quantity)||!Number.isInteger(face)||quantity<1||quantity>this.dicePerPlayer*2||face<1||face>6||!this.higher([quantity,face]))throw new Error("bid must use whole numbers and be higher than the public bid");if(this.mode==="epsilon-gto"){const ladder=[1,2].flatMap(q=>[1,2,3,4,5,6].map(f=>[q,f]));if(!this.bid&&quantity!==1)throw new Error("one-die epsilon-gto openings must have quantity one");if(this.bid){const index=ladder.findIndex(item=>item[0]===this.bid[0]&&item[1]===this.bid[1]),next=ladder[index+1];if(!next||quantity!==next[0]||face!==next[1])throw new Error("one-die epsilon-gto raises must advance exactly one bid step");}}return[quantity,face];}
  probability(bid,knownDice=this.player){if(!bid)return null;const[quantity,face]=bid,own=knownDice.filter(value=>value===face||(face!==1&&value===1)).length,needed=quantity-own;if(needed<=0)return 1;const p=face===1?1/6:1/3,total=this.dicePerPlayer;let result=0;for(let k=needed;k<=total;k+=1){let c=1;for(let i=1;i<=k;i+=1)c=c*(total-i+1)/i;result+=c*p**k*(1-p)**(total-k);}return result;}
  act(action,payload={}){if(action==="new_round"&&this.phase==="finished"){this.start();return;}if(action==="raise_bid"){if(this.phase!=="bidding"||this.turn!=="player")throw new Error("it is not your bidding turn");const bid=this.validate(Number(payload.quantity),Number(payload.face));this.bid=bid;this.bidHistory.push(bid);this.history.push({actor:"player",action:"raise",quantity:bid[0],face:bid[1]});this.turn="ai";this.aiRespond();return;}if(action==="challenge"){if(this.phase!=="bidding"||this.turn!=="player"||!this.bid)throw new Error("there is no bid to challenge");this.history.push({actor:"player",action:"challenge",bid:this.bid});this.resolve("player");return;}throw new Error("unknown liar's-dice action");}
  aiRespond(){if(this.mode==="epsilon-gto"){const distribution=ONE_DIE_LIAR_POLICY_MAP.get(liarPolicyKey(1,this.ai[0],this.bidHistory));if(!distribution)throw new Error("certified one-die policy is missing an information set");let target=Math.random(),selected=distribution.at(-1).action;for(const item of distribution){target-=item.probability;if(target<=0){selected=item.action;break;}}const audit=Object.fromEntries(distribution.map(item=>[item.action==="challenge"?"challenge":item.action.join("x"),item.probability]));if(selected==="challenge"){this.history.push({actor:"ai",action:"challenge",bid:this.bid,cfrDistribution:audit});this.resolve("ai");return;}this.bid=[...selected];this.bidHistory.push(this.bid);this.history.push({actor:"ai",action:"raise",quantity:this.bid[0],face:this.bid[1],cfrDistribution:audit});this.turn="player";return;}const evaluatedBid=[...this.bid],confidence=this.probability(this.bid,this.ai);if(confidence<.45||this.bid[0]>=this.dicePerPlayer*2){this.history.push({actor:"ai",action:"challenge",bid:this.bid,confidence});this.resolve("ai");return;}const preferred=[1,2,3,4,5,6].sort((a,b)=>(this.ai.filter(v=>v===b).length+(b===1?0:this.ai.filter(v=>v===1).length))-(this.ai.filter(v=>v===a).length+(a===1?0:this.ai.filter(v=>v===1).length)))[0],next=this.bid[0]<this.dicePerPlayer*2?[this.bid[0]+1,preferred]:[this.bid[0],this.bid[1]+1];if(!this.higher(next)||next[1]>6){this.history.push({actor:"ai",action:"challenge",bid:this.bid,confidence});this.resolve("ai");return;}this.bid=next;this.history.push({actor:"ai",action:"raise",quantity:next[0],face:next[1],evaluatedBid,confidence});this.turn="player";}
  resolve(challenger){const[quantity,face]=this.bid,count=[...this.player,...this.ai].filter(value=>value===face||(face!==1&&value===1)).length,claimTrue=count>=quantity,loser=claimTrue?challenger:challenger==="player"?"ai":"player",winner=loser==="player"?"ai":"player";if(winner==="player")this.playerScore+=1;else this.aiScore+=1;this.result={challenger,bid:this.bid,actualCount:count,claimTrue,winner,loser};this.phase="finished";this.turn="none";}
  snapshot(){const confidence=this.probability(this.bid),publicHistory=this.history.map(item=>Object.fromEntries(Object.entries(item).filter(([key])=>!["confidence","evaluatedBid","cfrDistribution"].includes(key)))),audit=this.phase==="finished"?(this.mode==="epsilon-gto"?this.history.filter(item=>item.actor==="ai"&&item.cfrDistribution).map(item=>({action:item.action,distribution:item.cfrDistribution})):this.history.filter(item=>item.actor==="ai"&&item.confidence!=null).map(item=>({action:item.action,bid:item.evaluatedBid||item.bid||[item.quantity,item.face],privateConfidence:item.confidence}))):null,last=this.mode==="epsilon-gto"&&this.bid?.[0]===2&&this.bid?.[1]===6;return{gameId:"liars-dice",mode:this.mode,phase:this.phase,roundNumber:this.round,dicePerPlayer:this.dicePerPlayer,playerDice:this.player,aiDice:this.phase==="finished"?this.ai:null,opponentDiceCount:this.ai.length,currentBid:this.bid,minimumBid:this.bid?{quantity:this.bid[1]<6?this.bid[0]:this.bid[0]+1,face:this.bid[1]<6?this.bid[1]+1:1}:null,turn:this.turn,playerScore:this.playerScore,aiScore:this.aiScore,claimProbability:confidence,history:publicHistory,postRoundDecisionAudit:audit,result:this.result,strategyScope:this.mode==="epsilon-gto"?"one_die_stepwise_bidding_chance_sampled_cfr":"private-dice threshold heuristic with post-round audit",strategyEvidence:this.mode==="epsilon-gto"?"epsilon_equilibrium_backed":"strong_heuristic",aiExploitability:this.mode==="epsilon-gto"?ONE_DIE_LIAR_POLICY.certification.exploitability:null,cfrCertification:this.mode==="epsilon-gto"?{passed:ONE_DIE_LIAR_POLICY.certification.passed,iterations:ONE_DIE_LIAR_POLICY.iterations,informationSets:ONE_DIE_LIAR_POLICY.policy.length,maximumAveragePositiveRegret:Math.max(...ONE_DIE_LIAR_POLICY.averagePositiveRegret),exploitability:ONE_DIE_LIAR_POLICY.certification.exploitability}:null,legalActions:this.phase==="bidding"&&this.turn==="player"?(!this.bid?["raise_bid"]:last?["challenge"]:["raise_bid","challenge"]):this.phase==="finished"?["new_round"]:[],informationSet:{privateHand:this.player,publicHistory,opponentDiceCount:this.ai.length,claimProbability:confidence}};}
}

const battleKey = (cell) => `${cell[0]},${cell[1]}`;
const battleCell = (key) => key.split(",").map(Number);
function battlePlacements(size, length) {
  const result=[];
  for(let row=0;row<size;row+=1)for(let column=0;column<=size-length;column+=1)result.push(Array.from({length},(_,offset)=>[row,column+offset]));
  for(let row=0;row<=size-length;row+=1)for(let column=0;column<size;column+=1)result.push(Array.from({length},(_,offset)=>[row+offset,column]));
  return result;
}
function battleFleet(size, lengths) {
  for(let attempt=0;attempt<1000;attempt+=1){const occupied=new Set(),ships=[];for(const length of lengths){const candidates=battlePlacements(size,length).filter(cells=>cells.every(cell=>!occupied.has(battleKey(cell))));if(!candidates.length)break;const cells=randomChoice(candidates),keys=new Set(cells.map(battleKey));keys.forEach(key=>occupied.add(key));ships.push({length,cells:keys});}if(ships.length===lengths.length)return{ships,shots:new Set(),hits:new Set()};}
  throw new Error("could not place a legal fleet");
}
function battleFire(board, cell, size) {
  const key=battleKey(cell);if(cell.some(value=>!Number.isInteger(value)||value<0||value>=size))throw new Error("shot is outside the board");if(board.shots.has(key))throw new Error("the same cell cannot be fired at twice");board.shots.add(key);const ship=board.ships.find(item=>item.cells.has(key));if(!ship)return{cell,hit:false,sunk:false,sunkLength:null,sunkCells:[]};board.hits.add(key);const sunk=[...ship.cells].every(item=>board.hits.has(item));return{cell,hit:true,sunk,sunkLength:sunk?ship.length:null,sunkCells:sunk?[...ship.cells].map(battleCell):[]};
}
function battleTracker(lengths){return{shots:new Set(),misses:new Set(),hits:new Set(),sunk:new Set(),remaining:[...lengths]};}
function observeBattle(tracker,outcome){const key=battleKey(outcome.cell);tracker.shots.add(key);if(!outcome.hit){tracker.misses.add(key);return;}tracker.hits.add(key);if(outcome.sunk){tracker.remaining.splice(tracker.remaining.indexOf(outcome.sunkLength),1);for(const cell of outcome.sunkCells){const item=battleKey(cell);tracker.sunk.add(item);tracker.hits.delete(item);}}}
function battleHitClusters(hitKeys){const remaining=new Set(hitKeys),clusters=[];while(remaining.size){const seed=remaining.values().next().value;remaining.delete(seed);const cluster=[seed],frontier=[battleCell(seed)];while(frontier.length){const[row,column]=frontier.pop();for(const cell of[[row-1,column],[row+1,column],[row,column-1],[row,column+1]]){const key=battleKey(cell);if(remaining.delete(key)){cluster.push(key);frontier.push(cell);}}}const rows=new Set(cluster.map(key=>battleCell(key)[0])),columns=new Set(cluster.map(key=>battleCell(key)[1]));if(rows.size===1||columns.size===1)clusters.push(new Set(cluster));else for(const key of cluster.sort())clusters.push(new Set([key]));}return clusters;}
function battleDensity(tracker,size){const scores=new Map();for(let row=0;row<size;row+=1)for(let column=0;column<size;column+=1){const key=battleKey([row,column]);if(!tracker.shots.has(key))scores.set(key,0);}let candidatePlacements=0;const clusters=battleHitClusters(tracker.hits);for(const length of tracker.remaining){let candidates=battlePlacements(size,length).filter(cells=>cells.every(cell=>!tracker.misses.has(battleKey(cell))&&!tracker.sunk.has(battleKey(cell))));if(clusters.length&&size<=12){const focused=candidates.filter(cells=>{const keys=new Set(cells.map(battleKey));return clusters.some(cluster=>[...cluster].every(key=>keys.has(key)));});if(focused.length)candidates=focused;}else if(clusters.length){const focused=candidates.filter(cells=>cells.some(cell=>tracker.hits.has(battleKey(cell))));if(focused.length)candidates=focused;}candidatePlacements+=candidates.length;for(const cells of candidates)for(const cell of cells){const key=battleKey(cell);if(scores.has(key))scores.set(key,scores.get(key)+1);}}return{scores,candidatePlacements};}
function chooseBattleShot(tracker,size,randomize=true){const{scores,candidatePlacements}=battleDensity(tracker,size),peak=Math.max(...scores.values()),best=[...scores].filter(([,score])=>score===peak).map(([key])=>key).sort(),key=randomize?randomChoice(best):best[0];return{cell:battleCell(key),analysis:{candidatePlacements,peakDensity:peak,tiedBestCells:best.length,searchMode:tracker.hits.size?"target":"hunt",coverageShare:candidatePlacements?peak/candidatePlacements:0,chosenCell:battleCell(key)}};}
const BATTLE_FLEETS={10:[5,4,3,3,2],12:[6,5,4,3,3,2],15:[7,6,5,4,4,3,2]};
function battleOrientation(ship){return new Set([...ship.cells].map(key=>battleCell(key)[0])).size===1?"horizontal":"vertical";}
function rotateBattleShip(board,shipId,size){if(!Number.isInteger(shipId)||shipId<0||shipId>=board.ships.length)throw new Error("unknown ship");const ship=board.ships[shipId],horizontal=battleOrientation(ship)==="horizontal",coordinates=[...ship.cells].map(battleCell),anchorRow=Math.min(...coordinates.map(cell=>cell[0])),anchorColumn=Math.min(...coordinates.map(cell=>cell[1])),occupied=new Set(board.ships.filter((_,index)=>index!==shipId).flatMap(item=>[...item.cells])),candidates=[];if(horizontal){for(let row=0;row<=size-ship.length;row+=1)for(let column=0;column<size;column+=1){const cells=Array.from({length:ship.length},(_,offset)=>[row+offset,column]),keys=new Set(cells.map(battleKey));if([...keys].every(key=>!occupied.has(key)))candidates.push(keys);}}else{for(let row=0;row<size;row+=1)for(let column=0;column<=size-ship.length;column+=1){const cells=Array.from({length:ship.length},(_,offset)=>[row,column+offset]),keys=new Set(cells.map(battleKey));if([...keys].every(key=>!occupied.has(key)))candidates.push(keys);}}if(!candidates.length)throw new Error("no collision-free rotation is available");candidates.sort((a,b)=>{const ca=[...a].map(battleCell),cb=[...b].map(battleCell),da=Math.abs(Math.min(...ca.map(x=>x[0]))-anchorRow)+Math.abs(Math.min(...ca.map(x=>x[1]))-anchorColumn),db=Math.abs(Math.min(...cb.map(x=>x[0]))-anchorRow)+Math.abs(Math.min(...cb.map(x=>x[1]))-anchorColumn);return da-db;});board.ships[shipId]={length:ship.length,cells:candidates[0]};}

class BattleshipSession {
  constructor(options={}){this.configure(boundedInteger(options.boardSize,10,10,15,"boardSize"));}
  configure(size){if(!BATTLE_FLEETS[size])throw new Error("boardSize must be 10, 12, or 15");this.size=size;this.lengths=[...BATTLE_FLEETS[size]];this.player=battleFleet(this.size,this.lengths);this.enemy=battleFleet(this.size,this.lengths);this.ai=battleTracker(this.lengths);this.advisor=battleTracker(this.lengths);this.phase="placement";this.turn=0;this.volley=1;this.playerShotsInVolley=0;this.winner=null;this.history=[];this.lastAiAnalysis=null;}
  salvoSize(){return this.size===15?2:1;}
  remaining(board){return board.ships.filter(ship=>![...ship.cells].every(key=>board.hits.has(key))).map(ship=>ship.length);}
  boardPayload(board,reveal){const cells=[];for(let row=0;row<this.size;row+=1)for(let column=0;column<this.size;column+=1){const key=battleKey([row,column]),shipId=board.ships.findIndex(item=>item.cells.has(key)),ship=shipId>=0?board.ships[shipId]:null,sunk=Boolean(ship&&[...ship.cells].every(item=>board.hits.has(item)));cells.push({row,column,shot:board.shots.has(key),hit:board.hits.has(key),sunk,ship:reveal?Boolean(ship):sunk,shipId:reveal||sunk?shipId:null});}return cells;}
  outcome(outcome){return{cell:outcome.cell,hit:outcome.hit,sunk:outcome.sunk,sunkLength:outcome.sunkLength};}
  act(action,payload={}){if(action==="randomize_fleet"){if(this.phase!=="placement")throw new Error("fleet placement is already locked");this.player=battleFleet(this.size,this.lengths);return;}if(action==="set_board_size"){if(this.phase!=="placement")throw new Error("board size can only change during placement");const size=Number(payload.boardSize);if(!Number.isInteger(size)||!BATTLE_FLEETS[size])throw new Error("boardSize must be 10, 12, or 15");this.configure(size);return;}if(action==="rotate_ship"){if(this.phase!=="placement")throw new Error("ships can only rotate during placement");rotateBattleShip(this.player,Number(payload.shipId),this.size);return;}if(action==="start_battle"){if(this.phase!=="placement")throw new Error("battle has already started");this.phase="player_turn";return;}if(action!=="fire"||this.phase!=="player_turn")throw new Error("fire only when the battle is active");const cell=[Number(payload.row),Number(payload.column)],playerOutcome=battleFire(this.enemy,cell,this.size);observeBattle(this.advisor,playerOutcome);this.turn+=1;const event={turn:this.turn,volley:this.volley,playerShot:this.outcome(playerOutcome),aiShot:null,aiShots:[]};if(!this.remaining(this.enemy).length){this.phase="finished";this.winner="player";this.history.push(event);return;}this.playerShotsInVolley+=1;if(this.playerShotsInVolley<this.salvoSize()){this.history.push(event);return;}const analyses=[];for(let shot=0;shot<this.salvoSize();shot+=1){const decision=chooseBattleShot(this.ai,this.size),aiOutcome=battleFire(this.player,decision.cell,this.size);observeBattle(this.ai,aiOutcome);event.aiShots.push(this.outcome(aiOutcome));analyses.push(decision.analysis);if(!this.remaining(this.player).length){this.phase="finished";this.winner="ai";break;}}event.aiShot=event.aiShots[0]||null;this.lastAiAnalysis={...analyses.at(-1),volleyShots:analyses};this.history.push(event);this.playerShotsInVolley=0;this.volley+=1;}
  snapshot(){const density=battleDensity(this.advisor,this.size),suggestion=this.phase==="player_turn"?chooseBattleShot(this.advisor,this.size,false).cell:null,finished=this.phase==="finished";return{gameId:"battleship",phase:this.phase,turn:this.turn,volleyNumber:this.volley,salvoSize:this.salvoSize(),shotsRemainingInVolley:this.phase==="player_turn"?this.salvoSize()-this.playerShotsInVolley:0,winner:this.winner,boardSize:this.size,boardSizes:Object.keys(BATTLE_FLEETS).map(Number),shipLengths:this.lengths,fleet:this.player.ships.map((ship,id)=>({id,length:ship.length,orientation:battleOrientation(ship)})),playerBoard:this.boardPayload(this.player,true),enemyBoard:this.boardPayload(this.enemy,finished),playerShipsRemaining:this.remaining(this.player),enemyShipsRemaining:this.remaining(this.enemy),suggestedShot:suggestion,candidatePlacementCount:density.candidatePlacements,lastAiAnalysis:this.lastAiAnalysis,history:this.history,strategyScope:"cluster-consistent one-step placement density on 10x10/12x12; tail-protected legacy density on 15x15; not a full-fleet posterior optimum",legalActions:this.phase==="placement"?["randomize_fleet","set_board_size","rotate_ship","start_battle"]:this.phase==="player_turn"?["fire"]:[],informationSet:{misses:[...this.advisor.misses].map(battleCell),unresolvedHits:[...this.advisor.hits].map(battleCell),sunkCells:[...this.advisor.sunk].map(battleCell),remainingShipLengths:this.advisor.remaining,candidatePlacementCount:density.candidatePlacements,confirmedEnemyHits:this.advisor.hits.size+this.advisor.sunk.size,enemySegmentsTotal:this.lengths.reduce((a,b)=>a+b,0),searchedCells:this.advisor.shots.size,boardCells:this.size*this.size}};}
}

const MASTERMIND_SYMBOLS=[0,1,2,3,4,5,6,7,8,9];
const MASTERMIND_CODES=[];
for(const a of MASTERMIND_SYMBOLS)for(const b of MASTERMIND_SYMBOLS)for(const c of MASTERMIND_SYMBOLS)for(const d of MASTERMIND_SYMBOLS)if(new Set([a,b,c,d]).size===4)MASTERMIND_CODES.push([a,b,c,d]);
class MastermindSession {
  constructor(options = {}) { this.length=4; this.symbols=MASTERMIND_SYMBOLS; this.maxAttempts=10; this.allCodes=MASTERMIND_CODES; this.gamesCompleted=0;this.gamesSolved=0;this.totalSolvedAttempts=0;this.bestAttempts=null;this.start(); }
  start() { this.secret=[...this.allCodes[Math.floor(Math.random()*this.allCodes.length)]]; this.candidates=[...this.allCodes]; this.attempts=[]; this.phase="playing"; this.result=null; }
  feedback(guess, secret) { const exact=guess.reduce((n,v,i)=>n+(v===secret[i]?1:0),0); const shared=guess.filter(v=>secret.includes(v)).length; return [exact,shared-exact]; }
  sample(values,limit){if(values.length<=limit)return values;return Array.from({length:limit},(_,index)=>values[Math.floor(index*values.length/limit)]);}
  suggestion() { if(!this.candidates.length)return null;if(this.candidates.length===1)return{guess:this.candidates[0],worstCaseRemaining:1,expectedRemaining:1,evaluatedGuesses:1,exactSearch:true};let pool;if(this.candidates.length===this.allCodes.length){pool=[[0,1,2,3]];}else if(this.candidates.length<=160){pool=this.allCodes;}else if(this.candidates.length<=800){pool=[...new Map([...this.candidates,...this.sample(this.allCodes,361)].map(code=>[code.join(""),code])).values()];}else{pool=[...new Map([...this.sample(this.candidates,280),...this.sample(this.allCodes,120)].map(code=>[code.join(""),code])).values()];}const candidateKeys=new Set(this.candidates.map(code=>code.join("")));let best=null;for(const guess of pool){const counts={};for(const candidate of this.candidates){const key=this.feedback(guess,candidate).join(",");counts[key]=(counts[key]||0)+1;}const sizes=Object.values(counts),worst=Math.max(...sizes),expected=sizes.reduce((sum,size)=>sum+size*size,0)/this.candidates.length,key=[worst,expected,candidateKeys.has(guess.join(""))?0:1,...guess];if(!best||key.some((value,index)=>value<best.key[index]&&key.slice(0,index).every((prior,i)=>prior===best.key[i]))){best={guess,worstCaseRemaining:worst,expectedRemaining:expected,evaluatedGuesses:pool.length,exactSearch:pool.length===this.allCodes.length,key};}}delete best.key;return best; }
  act(action,payload={}) { if(action==="new_game"){this.start();return;} if(action!=="submit_guess"||this.phase!=="playing")throw new Error("submit a guess while the game is active"); const guess=(payload.guess||[]).map(Number); if(guess.length!==4||guess.some(v=>!Number.isInteger(v))||new Set(guess).size!==4||guess.some(v=>!this.symbols.includes(v)))throw new Error("guess must contain four distinct digits from 0 to 9"); const beforeCandidates=this.candidates.length,[exact,partial]=this.feedback(guess,this.secret);this.candidates=this.candidates.filter(candidate=>{const f=this.feedback(guess,candidate);return f[0]===exact&&f[1]===partial;});const afterCandidates=this.candidates.length;this.attempts.push({guess,exact,partial,beforeCandidates,afterCandidates,eliminated:beforeCandidates-afterCandidates}); if(exact===4){this.phase="finished";this.result={won:true,secret:this.secret,attempts:this.attempts.length};this.gamesCompleted+=1;this.gamesSolved+=1;this.totalSolvedAttempts+=this.attempts.length;this.bestAttempts=this.bestAttempts===null?this.attempts.length:Math.min(this.bestAttempts,this.attempts.length);}else if(this.attempts.length>=this.maxAttempts){this.phase="finished";this.result={won:false,secret:this.secret,attempts:this.attempts.length};this.gamesCompleted+=1;} }
  snapshot() { const analysis=this.phase==="playing"?this.suggestion():null; return {gameId:"mastermind",phase:this.phase,length:4,symbols:this.symbols,maxAttempts:10,attemptsUsed:this.attempts.length,attempts:this.attempts,candidateCount:this.candidates.length,initialCandidateCount:this.allCodes.length,suggestedGuess:analysis?analysis.guess:null,suggestionAnalysis:analysis?{worstCaseRemaining:analysis.worstCaseRemaining,expectedRemaining:analysis.expectedRemaining,evaluatedGuesses:analysis.evaluatedGuesses,exactSearch:analysis.exactSearch}:null,result:this.result,legalActions:this.phase==="playing"?["submit_guess"]:["new_game"],sessionStats:{gamesCompleted:this.gamesCompleted,gamesSolved:this.gamesSolved,averageSolvedAttempts:this.gamesSolved?this.totalSolvedAttempts/this.gamesSolved:null,bestAttempts:this.bestAttempts},strategyScope:"bounded_one_step_minimax_then_expected_partition",informationSet:{candidateCount:this.candidates.length,candidatePreview:this.candidates.slice(0,8),feedbackHistory:this.attempts}}; }
}

const PURSUIT_NODES={1:[8,14],2:[28,9],3:[50,8],4:[72,12],5:[91,20],6:[16,37],7:[38,31],8:[61,34],9:[82,40],10:[7,61],11:[29,57],12:[51,60],13:[74,63],14:[93,58],15:[19,84],16:[43,89],17:[69,86],18:[92,82]};
const PURSUIT_TAXI=[[1,2],[1,6],[2,3],[2,6],[2,7],[3,4],[3,7],[3,8],[4,5],[4,8],[4,9],[5,9],[6,7],[6,10],[6,11],[7,8],[7,11],[7,12],[8,9],[8,12],[8,13],[9,13],[9,14],[10,11],[10,15],[11,12],[11,15],[11,16],[12,13],[12,16],[12,17],[13,14],[13,17],[13,18],[14,18],[15,16],[16,17],[17,18]];
const PURSUIT_BUS=[[1,7],[2,8],[3,9],[4,7],[5,8],[6,12],[7,13],[8,14],[9,12],[10,16],[11,17],[12,18],[13,16],[14,17]];
const PURSUIT_EDGES=[...PURSUIT_TAXI.map(([from,to])=>({from,to,transport:"taxi"})),...PURSUIT_BUS.map(([from,to])=>({from,to,transport:"bus"}))];
const PURSUIT_GRAPH=Object.fromEntries(Object.keys(PURSUIT_NODES).map(node=>[Number(node),[]]));
for(const edge of PURSUIT_EDGES){PURSUIT_GRAPH[edge.from].push([edge.to,edge.transport]);PURSUIT_GRAPH[edge.to].push([edge.from,edge.transport]);}
function pursuitDistances(start){const distances={[start]:0},queue=[start];while(queue.length){const node=queue.shift();for(const[neighbor]of PURSUIT_GRAPH[node])if(distances[neighbor]===undefined){distances[neighbor]=distances[node]+1;queue.push(neighbor);}}return distances;}
const PURSUIT_DISTANCES=Object.fromEntries(Object.keys(PURSUIT_NODES).map(node=>[Number(node),pursuitDistances(Number(node))]));
class HiddenPursuitSession {
  constructor(){this.maxRounds=12;this.revealRounds=[3,6,9];this.gamesCompleted=0;this.detectiveWins=0;this.start();}
  start(){this.detectives=[1,18];this.fugitive=randomChoice(Object.keys(PURSUIT_NODES).map(Number).filter(node=>!this.detectives.includes(node)));this.belief=new Set(Object.keys(PURSUIT_NODES).map(Number).filter(node=>!this.detectives.includes(node)));this.round=1;this.currentDetective=0;this.phase="detective_turn";this.winner=null;this.lastTransport=null;this.lastReveal=null;this.history=[];this.recorded=false;}
  legalMoves(index=this.currentDetective){const occupied=this.detectives[1-index];return PURSUIT_GRAPH[this.detectives[index]].map(([node])=>node).filter(node=>node!==occupied).sort((a,b)=>a-b);}
  beliefAfter(mode){const next=new Set();for(const origin of this.belief)for(const[destination,edgeMode]of PURSUIT_GRAPH[origin])if(edgeMode===mode&&!this.detectives.includes(destination))next.add(destination);return next;}
  chooseFugitive(){const candidates=PURSUIT_GRAPH[this.fugitive].filter(([node])=>!this.detectives.includes(node)),scored=[];for(const[destination,mode]of candidates){const distance=Math.min(...this.detectives.map(detective=>PURSUIT_DISTANCES[destination][detective])),exits=PURSUIT_GRAPH[destination].filter(([node])=>!this.detectives.includes(node)).length,ambiguity=this.beliefAfter(mode).size;scored.push({destination,mode,score:distance*20+exits+ambiguity*.35});}const peak=Math.max(...scored.map(item=>item.score));return randomChoice(scored.filter(item=>item.score===peak));}
  finish(winner){this.phase="finished";this.winner=winner;this.belief=new Set([this.fugitive]);if(!this.recorded){this.gamesCompleted+=1;if(winner==="detectives")this.detectiveWins+=1;this.recorded=true;}}
  moveFugitive(){const legal=PURSUIT_GRAPH[this.fugitive].filter(([node])=>!this.detectives.includes(node));if(!legal.length){this.finish("detectives");return;}const move=this.chooseFugitive();this.fugitive=move.destination;this.lastTransport=move.mode;this.belief=this.beliefAfter(move.mode);const revealed=this.revealRounds.includes(this.round);if(revealed){this.belief=new Set([this.fugitive]);this.lastReveal=this.fugitive;}this.history.push({round:this.round,actor:"fugitive",from:null,to:revealed?this.fugitive:null,transport:move.mode,revealed});if(this.round>=this.maxRounds)this.finish("fugitive");else this.round+=1;}
  act(action,payload={}){if(action==="new_game"){this.start();return;}if(action!=="move_detective"||this.phase!=="detective_turn")throw new Error("detectives can move only during their turn");const destination=boundedInteger(payload.node,0,1,18,"node");if(!this.legalMoves().includes(destination))throw new Error("destination is not a legal detective move");const actor=this.currentDetective,origin=this.detectives[actor];this.detectives[actor]=destination;if(destination===this.fugitive){this.history.push({round:this.round,actor,from:origin,to:destination,capture:true});this.finish("detectives");return;}this.belief.delete(destination);this.history.push({round:this.round,actor,from:origin,to:destination,capture:false});if(actor===0)this.currentDetective=1;else{this.currentDetective=0;this.moveFugitive();}}
  snapshot(){const finished=this.phase==="finished";return{gameId:"hidden-pursuit",phase:this.phase,round:this.round,maxRounds:this.maxRounds,revealRounds:this.revealRounds,detectives:this.detectives,currentDetective:this.currentDetective,legalMoves:finished?[]:this.legalMoves(),belief:[...this.belief].sort((a,b)=>a-b),lastTransport:this.lastTransport,lastReveal:this.lastReveal,fugitivePosition:finished?this.fugitive:null,winner:this.winner,nodes:Object.entries(PURSUIT_NODES).map(([id,[x,y]])=>({id:Number(id),x,y})),edges:PURSUIT_EDGES,history:this.history,legalActions:finished?["new_game"]:["move_detective"],sessionStats:{gamesCompleted:this.gamesCompleted,detectiveWins:this.detectiveWins},informationSet:{possibleNodes:[...this.belief].sort((a,b)=>a-b),possibleCount:this.belief.size,lastPublicTransport:this.lastTransport,lastRevealedNode:this.lastReveal}};}
}

const GUESS_WHO_QUESTIONS=[
  {id:"hair_black",attribute:"hair",value:"black",label:"Does the person have black hair?"},
  {id:"hair_brown",attribute:"hair",value:"brown",label:"Does the person have brown hair?"},
  {id:"hair_blond",attribute:"hair",value:"blond",label:"Does the person have blond hair?"},
  {id:"hair_red",attribute:"hair",value:"red",label:"Does the person have red hair?"},
  {id:"glasses",attribute:"glasses",value:true,label:"Does the person wear glasses?"},
  {id:"hat",attribute:"hat",value:true,label:"Does the person wear a hat?"},
  {id:"facial_hair",attribute:"facialHair",value:true,label:"Does the person have facial hair?"},
  {id:"smiling",attribute:"smiling",value:true,label:"Is the person smiling?"},
];
const GUESS_WHO_NAMES=["Ada","Bruno","Cleo","Dante","Esme","Farah","Hugo","Iris","Jules","Kira","Leon","Mira","Nico","Opal","Pavel","Quinn","Rosa","Soren","Talia","Uma","Vik","Wren","Xavi","Yara"];
const GUESS_WHO_PATTERNS={black:[0,3,5,10,12,15],brown:[1,2,7,8,13,14],blond:[0,6,7,9,10,15],red:[1,4,6,9,11,14]};
const GUESS_WHO_CHARACTERS=[];
let guessWhoNameIndex=0;
for(const[hair,patterns]of Object.entries(GUESS_WHO_PATTERNS))for(const pattern of patterns){GUESS_WHO_CHARACTERS.push({name:GUESS_WHO_NAMES[guessWhoNameIndex++],hair,glasses:Boolean(pattern&1),hat:Boolean(pattern&2),facialHair:Boolean(pattern&4),smiling:Boolean(pattern&8)});}
const GUESS_WHO_FULL=(1<<GUESS_WHO_CHARACTERS.length)-1;
const GUESS_WHO_ALL_QUESTIONS=(1<<GUESS_WHO_QUESTIONS.length)-1;
const GUESS_WHO_YES_MASKS=GUESS_WHO_QUESTIONS.map(question=>GUESS_WHO_CHARACTERS.reduce((mask,character,index)=>character[question.attribute]===question.value?mask|(1<<index):mask,0));
const GUESS_WHO_EXPECTED_MEMO=new Map();
function guessWhoCount(mask){let count=0;for(let value=mask;value;value&=value-1)count+=1;return count;}
function guessWhoSplit(candidates,index){const yes=candidates&GUESS_WHO_YES_MASKS[index];return[yes,candidates&(~GUESS_WHO_YES_MASKS[index]&GUESS_WHO_FULL)];}
function guessWhoExpected(candidates,remaining){if(guessWhoCount(candidates)<=1)return 0;const key=`${candidates}:${remaining}`;if(GUESS_WHO_EXPECTED_MEMO.has(key))return GUESS_WHO_EXPECTED_MEMO.get(key);const total=guessWhoCount(candidates);let best=Infinity;for(let index=0;index<GUESS_WHO_QUESTIONS.length;index+=1){const bit=1<<index;if(!(remaining&bit))continue;const[yes,no]=guessWhoSplit(candidates,index);if(!yes||!no)continue;const next=remaining&~bit,value=1+guessWhoCount(yes)/total*guessWhoExpected(yes,next)+guessWhoCount(no)/total*guessWhoExpected(no,next);best=Math.min(best,value);}GUESS_WHO_EXPECTED_MEMO.set(key,best);return best;}
function guessWhoRecommendation(candidates,remaining){const total=guessWhoCount(candidates);if(total===1){const index=Math.log2(candidates);return{type:"guess",character:GUESS_WHO_CHARACTERS[index].name,projectedExpectedTurns:1,modelScope:"exact_fixed_roster_question_bank"};}let best=null;for(let index=0;index<GUESS_WHO_QUESTIONS.length;index+=1){const bit=1<<index;if(!(remaining&bit))continue;const[yes,no]=guessWhoSplit(candidates,index);if(!yes||!no)continue;const yesCount=guessWhoCount(yes),noCount=guessWhoCount(no),next=remaining&~bit,future=yesCount/total*guessWhoExpected(yes,next)+noCount/total*guessWhoExpected(no,next),key=[future,Math.max(yesCount,noCount),index];if(!best||key.some((value,keyIndex)=>value<best.key[keyIndex]&&key.slice(0,keyIndex).every((prior,i)=>prior===best.key[i]))){best={type:"question",questionId:GUESS_WHO_QUESTIONS[index].id,label:GUESS_WHO_QUESTIONS[index].label,yesCount,noCount,worstRemaining:Math.max(yesCount,noCount),expectedRemaining:(yesCount*yesCount+noCount*noCount)/total,projectedExpectedTurns:1+future+1,modelScope:"exact_fixed_roster_question_bank",key};}}delete best.key;return best;}
class GuessWhoSession{
  constructor(){this.maxTurns=8;this.gamesCompleted=0;this.gamesWon=0;this.totalWinningTurns=0;this.bestTurns=null;this.start();}
  start(){this.secret=Math.floor(Math.random()*GUESS_WHO_CHARACTERS.length);this.candidates=GUESS_WHO_FULL;this.remaining=GUESS_WHO_ALL_QUESTIONS;this.turns=0;this.phase="playing";this.history=[];this.result=null;}
  finish(won,reason){this.candidates=1<<this.secret;this.phase="finished";this.result={won,reason,secret:GUESS_WHO_CHARACTERS[this.secret].name,turns:this.turns};this.gamesCompleted+=1;if(won){this.gamesWon+=1;this.totalWinningTurns+=this.turns;this.bestTurns=this.bestTurns===null?this.turns:Math.min(this.bestTurns,this.turns);}}
  act(action,payload={}){if(action==="new_game"){this.start();return;}if(this.phase!=="playing")throw new Error("start a new Guess Who game first");if(action==="ask_question"){const index=GUESS_WHO_QUESTIONS.findIndex(question=>question.id===payload.questionId);if(index<0)throw new Error("unknown Guess Who question");const bit=1<<index;if(!(this.remaining&bit))throw new Error("that question has already been asked");const[yes,no]=guessWhoSplit(this.candidates,index);if(!yes||!no)throw new Error("that question no longer separates the remaining characters");const before=guessWhoCount(this.candidates),answer=Boolean(GUESS_WHO_YES_MASKS[index]&(1<<this.secret));this.candidates=answer?yes:no;this.remaining&=~bit;this.turns+=1;this.history.push({turn:this.turns,action:"question",questionId:payload.questionId,label:GUESS_WHO_QUESTIONS[index].label,answer,beforeCandidates:before,afterCandidates:guessWhoCount(this.candidates)});}else if(action==="guess_character"){const index=GUESS_WHO_CHARACTERS.findIndex(character=>character.name===payload.name);if(index<0)throw new Error("unknown Guess Who character");const bit=1<<index;if(!(this.candidates&bit))throw new Error("that character has already been eliminated");const before=guessWhoCount(this.candidates),correct=index===this.secret;this.turns+=1;if(!correct)this.candidates&=~bit;this.history.push({turn:this.turns,action:"guess",character:payload.name,correct,beforeCandidates:before,afterCandidates:guessWhoCount(this.candidates)});if(correct){this.candidates=bit;this.finish(true,"correct_guess");return;}}else throw new Error("unknown Guess Who action");if(this.turns>=this.maxTurns)this.finish(false,"turn_limit");}
  snapshot(){const finished=this.phase==="finished",scores={};for(let index=0;index<GUESS_WHO_QUESTIONS.length;index+=1){const bit=1<<index;if(!(this.remaining&bit))continue;const[yes,no]=guessWhoSplit(this.candidates,index);if(yes&&no)scores[GUESS_WHO_QUESTIONS[index].id]=[guessWhoCount(yes),guessWhoCount(no)];}const possibleNames=GUESS_WHO_CHARACTERS.filter((_,index)=>this.candidates&(1<<index)).map(character=>character.name);return{gameId:"guess-who",phase:this.phase,turnsUsed:this.turns,maxTurns:this.maxTurns,characters:GUESS_WHO_CHARACTERS.map((character,index)=>({...character,possible:Boolean(this.candidates&(1<<index)),secret:finished&&index===this.secret})),questions:GUESS_WHO_QUESTIONS.map((question,index)=>({id:question.id,label:question.label,used:!(this.remaining&(1<<index)),informative:Boolean(scores[question.id]),yesCount:scores[question.id]?.[0]||0,noCount:scores[question.id]?.[1]||0})),suggestion:finished?null:guessWhoRecommendation(this.candidates,this.remaining),history:this.history,result:this.result,legalActions:finished?["new_game"]:["ask_question","guess_character"],sessionStats:{gamesCompleted:this.gamesCompleted,gamesWon:this.gamesWon,averageWinningTurns:this.gamesWon?this.totalWinningTurns/this.gamesWon:null,bestTurns:this.bestTurns},informationSet:{possibleNames:[...possibleNames].sort(),possibleCount:possibleNames.length,usedQuestionIds:GUESS_WHO_QUESTIONS.filter((_,index)=>!(this.remaining&(1<<index))).map(question=>question.id).sort(),publicHistory:this.history}};}
}

const LOVE_NAMES={1:"Guard",2:"Priest",3:"Baron",4:"Handmaid",5:"Prince",6:"King",7:"Countess",8:"Princess"};
const LOVE_COUNTS={1:5,2:2,3:2,4:2,5:2,6:1,7:1,8:1};
class LoveLetterSession{
  constructor(options={}){if((options.mode??"heuristic")!=="heuristic")throw new Error("full Love Letter is not independently certified; only heuristic mode is available");this.targetScore=4;this.scores={player:0,ai:0};this.round=0;this.startRound();}
  other(actor){return actor==="player"?"ai":"player";}
  startRound(){
    this.round+=1;const deck=[];
    for(const[value,count]of Object.entries(LOVE_COUNTS))for(let index=0;index<count;index+=1)deck.push(Number(value));
    this.deck=shuffle(deck);this.burned=this.deck.pop();this.faceUp=[this.deck.pop(),this.deck.pop(),this.deck.pop()];
    this.hands={player:[this.deck.pop()],ai:[this.deck.pop()]};this.discards={player:[],ai:[]};
    this.protected={player:false,ai:false};this.known={player:null,ai:null};this.roundWinner=null;this.roundReason=null;this.history=[];
    this.phase="player_turn";this.beginTurn("player");
  }
  beginTurn(actor){this.protected[actor]=false;if(!this.deck.length){this.showdown();return;}this.hands[actor].push(this.deck.pop());this.phase=`${actor}_turn`;}
  legalCards(actor){const hand=this.hands[actor];if(hand.includes(7)&&(hand.includes(5)||hand.includes(6)))return[7];return[...new Set(hand)].sort((a,b)=>a-b);}
  legalPlays(actor){
    const opponent=this.other(actor),plays=[];
    for(const card of this.legalCards(actor)){
      if(card===1)for(let guess=2;guess<=8;guess+=1)plays.push({card,target:opponent,guess});
      else if([2,3,6].includes(card))plays.push({card,target:opponent,guess:null});
      else if(card===5){plays.push({card,target:actor,guess:null});if(!this.protected[opponent])plays.push({card,target:opponent,guess:null});}
      else plays.push({card,target:null,guess:null});
    }
    return plays;
  }
  belief(observer){
    const opponent=this.other(observer);
    if(this.known[observer]!==null&&this.hands[opponent].includes(this.known[observer]))return{[this.known[observer]]:1};
    const counts={...LOVE_COUNTS};
    for(const card of[...this.faceUp,...this.discards.player,...this.discards.ai,...this.hands[observer]])counts[card]-=1;
    return Object.fromEntries(Object.entries(counts).filter(([,count])=>count>0));
  }
  choose(actor){
    const plays=this.legalPlays(actor),belief=this.belief(actor),total=Object.values(belief).reduce((a,b)=>a+b,0)||1,opponent=this.other(actor);
    const kept=play=>this.hands[actor].find(card=>card!==play.card)??this.hands[actor][0];
    const probability=value=>(belief[value]||0)/total;
    const score=play=>{
      const keep=kept(play);let value=keep*.62;
      if(play.card===1)value+=10.5*probability(play.guess);
      else if(play.card===2)value+=this.known[actor]===null?2.1:.4;
      else if(play.card===3){let win=0,lose=0;for(const[card,count]of Object.entries(belief)){if(keep>Number(card))win+=count/total;if(keep<Number(card))lose+=count/total;}value+=9*win-10*lose;}
      else if(play.card===4)value+=3.2+(keep>=6?1.2:0);
      else if(play.card===5)value+=play.target===opponent?10.5*probability(8)+1.5*probability(7):-3-keep;
      else if(play.card===6)value+=Object.entries(belief).reduce((sum,[card,count])=>sum+Number(card)*count,0)/total-keep;
      else if(play.card===7)value-=.3;
      else if(play.card===8)value=-100;
      return value;
    };
    return plays.map(play=>({play,value:score(play)})).sort((a,b)=>b.value-a.value||a.play.card-b.play.card||(b.play.guess||0)-(a.play.guess||0))[0].play;
  }
  validPlay(actor,play){return this.legalPlays(actor).some(item=>item.card===play.card&&item.target===play.target&&item.guess===play.guess);}
  play(actor,play){
    if(this.phase!==`${actor}_turn`)throw new Error("it is not that player's turn");
    if(!this.validPlay(actor,play))throw new Error("illegal Love Letter play");
    this.hands[actor].splice(this.hands[actor].indexOf(play.card),1);this.discards[actor].push(play.card);
    const opponent=this.other(actor),event={actor,card:play.card,target:play.target,guess:play.guess,effect:"none"};
    if(play.card===1&&!this.protected[opponent]){if(this.hands[opponent][0]===play.guess){event.effect="guard_hit";this.finishRound(actor,"guard");}else event.effect="guard_miss";}
    else if(play.card===2&&!this.protected[opponent]){this.known[actor]=this.hands[opponent][0];event.effect="priest_seen";}
    else if(play.card===3&&!this.protected[opponent]){const mine=this.hands[actor][0],theirs=this.hands[opponent][0];if(mine!==theirs){const loser=mine<theirs?actor:opponent;event.effect="baron_loss";this.finishRound(this.other(loser),"baron");}else event.effect="baron_tie";}
    else if(play.card===4){this.protected[actor]=true;event.effect="protected";}
    else if(play.card===5){const target=play.target,discarded=this.hands[target].pop();this.discards[target].push(discarded);event.effect="prince_discard";event.discarded=discarded;this.known={player:null,ai:null};if(discarded===8)this.finishRound(this.other(target),"princess");else this.hands[target].push(this.deck.length?this.deck.pop():this.burned);}
    else if(play.card===6&&!this.protected[opponent]){[this.hands[actor],this.hands[opponent]]=[this.hands[opponent],this.hands[actor]];this.known[actor]=this.hands[opponent][0];this.known[opponent]=this.hands[actor][0];event.effect="traded";}
    else if(play.card===8)this.finishRound(opponent,"princess");
    this.history.push(event);
    if(["round_finished","match_finished"].includes(this.phase))return;
    this.known[opponent]=null;if(!this.deck.length){this.showdown();return;}this.beginTurn(opponent);
  }
  showdown(){
    const player=this.hands.player[0],ai=this.hands.ai[0];let winner,reason="showdown";
    if(player===ai){const playerTotal=this.discards.player.reduce((a,b)=>a+b,0),aiTotal=this.discards.ai.reduce((a,b)=>a+b,0);winner=playerTotal===aiTotal?randomChoice(["player","ai"]):(playerTotal>aiTotal?"player":"ai");reason="discard_tiebreak";}
    else winner=player>ai?"player":"ai";
    this.finishRound(winner,reason);
  }
  finishRound(winner,reason){this.roundWinner=winner;this.roundReason=reason;this.scores[winner]+=1;this.phase=this.scores[winner]>=this.targetScore?"match_finished":"round_finished";}
  act(action,payload={}){
    if(action==="next_round"){if(this.phase!=="round_finished")throw new Error("the current round is not finished");this.startRound();return;}
    if(action==="new_match"){this.scores={player:0,ai:0};this.round=0;this.startRound();return;}
    if(action!=="play_card"||this.phase!=="player_turn")throw new Error("play a card during your turn");
    const card=boundedInteger(payload.card,0,1,8,"card"),target=payload.target??null,guess=payload.guess===null||payload.guess===undefined||payload.guess===""?null:boundedInteger(payload.guess,0,2,8,"guess");
    this.play("player",{card,target,guess});if(this.phase==="ai_turn")this.play("ai",this.choose("ai"));
  }
  snapshot(){
    const finished=["round_finished","match_finished"].includes(this.phase),belief=this.belief("player"),total=Object.values(belief).reduce((a,b)=>a+b,0),suggestion=this.phase==="player_turn"?this.choose("player"):null;
    return{gameId:"love-letter",strategyEvidence:"heuristic",certificationStatus:"full_round_not_independently_certified",epsilonGtoRuntimeAllowed:false,phase:this.phase,roundNumber:this.round,targetScore:this.targetScore,scores:this.scores,playerHand:this.hands.player,opponentCardCount:this.hands.ai.length,opponentHand:finished?this.hands.ai:null,deckRemaining:this.deck.length,faceUpRemoved:this.faceUp,discards:this.discards,protected:this.protected,cardCatalog:Object.entries(LOVE_NAMES).map(([value,name])=>({value:Number(value),name,count:LOVE_COUNTS[value]})),legalCards:this.phase==="player_turn"?this.legalCards("player"):[],suggestedPlay:suggestion,history:this.history,roundResult:finished?{winner:this.roundWinner,reason:this.roundReason}:null,matchWinner:this.phase==="match_finished"?this.roundWinner:null,legalActions:this.phase==="player_turn"?["play_card"]:(this.phase==="round_finished"?["next_round"]:["new_match"]),strategyScope:"remaining-card belief heuristic without hidden-hand access",informationSet:{possibleCards:Object.entries(belief).map(([value,count])=>({value:Number(value),count,probability:total?count/total:0})),knownOpponentCard:this.known.player,publicHistory:this.history}};
  }
}

function investmentKelly(probability,odds){return Math.max(0,Math.min(1,(odds*probability-(1-probability))/odds));}
class InvestmentSession{
  constructor(){this.maxRounds=12;this.eliminationRounds=[4,7,10];this.start();}
  start(){this.round=1;this.phase="decision";this.history=[];this.contestants=[
    {id:"player",name:"You",skill:"odds_analyst",bankroll:1000,alive:true},
    {id:"kelly",name:"Kelly",skill:"full_kelly",bankroll:1000,alive:true},
    {id:"shield",name:"Shield",skill:"half_kelly",bankroll:1000,alive:true},
    {id:"chaser",name:"Chaser",skill:"rank_chaser",bankroll:1000,alive:true},
    {id:"rocket",name:"Rocket",skill:"longshot",bankroll:1000,alive:true},
    {id:"anchor",name:"Anchor",skill:"capital_preserver",bankroll:1000,alive:true},
  ];this.makeOffers();}
  makeOffers(){const odds=shuffle([.75,1.5,2,3,5]).slice(0,2),edges=shuffle([-.05,.02,.06,.1]).slice(0,2);this.offers=[{id:"A",netOdds:1,probability:.5,expectedReturn:0,kellyFraction:0},...odds.map((netOdds,index)=>{const probability=Math.min(.82,Math.max(.08,(1+edges[index])/(netOdds+1)));return{id:String.fromCharCode(66+index),netOdds,probability,expectedReturn:probability*netOdds-(1-probability),kellyFraction:investmentKelly(probability,netOdds)};})];}
  rankings(){return[...this.contestants].sort((a,b)=>Number(b.alive)-Number(a.alive)||b.bankroll-a.bankroll);}
  aiChoice(contestant){const positive=this.offers.filter(offer=>offer.expectedReturn>0),pool=positive.length?positive:this.offers;if(contestant.skill==="longshot")return{offer:[...this.offers].sort((a,b)=>b.netOdds-a.netOdds)[0],fraction:.45};const offer=[...pool].sort((a,b)=>b.expectedReturn-a.expectedReturn||b.kellyFraction-a.kellyFraction)[0];if(contestant.skill==="half_kelly")return{offer,fraction:Math.min(.35,offer.kellyFraction*.5)};if(contestant.skill==="capital_preserver")return{offer,fraction:Math.min(.12,offer.kellyFraction*.35)};if(contestant.skill==="rank_chaser"){const living=this.contestants.filter(item=>item.alive).map(item=>item.bankroll).sort((a,b)=>a-b),median=living[Math.floor(living.length/2)];return{offer,fraction:Math.min(.65,offer.kellyFraction*(contestant.bankroll<median?1.8:.8))};}return{offer,fraction:Math.min(.6,offer.kellyFraction)};}
  invest(offerId,fraction){if(this.phase!=="decision")throw new Error("the tournament is not awaiting an investment");if(![0,.1,.25,.5,.75].includes(fraction))throw new Error("choose one of the displayed stake fractions");const playerOffer=this.offers.find(item=>item.id===offerId);if(!playerOffer)throw new Error("unknown opportunity");const choices={player:{offer:playerOffer,fraction}};for(const contestant of this.contestants)if(contestant.alive&&contestant.id!=="player")choices[contestant.id]=this.aiChoice(contestant);const results=[];for(const contestant of this.contestants){if(!contestant.alive)continue;const choice=choices[contestant.id],before=contestant.bankroll,stake=before*choice.fraction,won=Math.random()<choice.offer.probability;contestant.bankroll=before+(won?stake*choice.offer.netOdds:-stake);results.push({id:contestant.id,offer:choice.offer.id,fraction:choice.fraction,won,before,after:contestant.bankroll});}let eliminated=null;if(this.eliminationRounds.includes(this.round)){const loser=this.contestants.filter(item=>item.alive).sort((a,b)=>a.bankroll-b.bankroll||a.id.localeCompare(b.id))[0];loser.alive=false;eliminated=loser.id;}this.history.push({round:this.round,results,eliminated});const player=this.contestants.find(item=>item.id==="player");if(!player.alive||this.round>=this.maxRounds){this.phase="finished";return;}this.round+=1;this.makeOffers();}
  act(action,payload={}){if(action==="new_game"){this.start();return;}if(action!=="invest")throw new Error("unknown investment action");this.invest(String(payload.offerId||""),Number(payload.fraction));}
  snapshot(){const rankings=this.rankings(),player=this.contestants.find(item=>item.id==="player"),best=[...this.offers].sort((a,b)=>b.expectedReturn-a.expectedReturn||b.kellyFraction-a.kellyFraction)[0],winner=this.phase==="finished"&&this.round>=this.maxRounds?[...this.contestants].filter(item=>item.alive).sort((a,b)=>b.bankroll-a.bankroll)[0].id:null;return{gameId:"investment",phase:this.phase,roundNumber:this.round,maxRounds:this.maxRounds,eliminationRounds:this.eliminationRounds,playerRank:rankings.findIndex(item=>item.id==="player")+1,playerBankroll:player.bankroll,offers:this.phase==="decision"?this.offers:[],rankings,lastRound:this.history.at(-1)||null,winner,suggestion:this.phase==="decision"?{offerId:best.id,kellyFraction:best.kellyFraction,reason:"highest_expected_edge_then_log_growth"}:null,legalActions:this.phase==="decision"?["invest"]:["new_game"],strategyScope:"virtual bankroll; Kelly maximizes asymptotic log growth, not tournament survival or title probability",informationSet:{analystProbabilities:Object.fromEntries(this.offers.map(offer=>[offer.id,offer.probability])),opponentSkills:Object.fromEntries(this.contestants.filter(item=>item.id!=="player").map(item=>[item.id,item.skill])),privateOpponentChoices:true,publicHistory:this.history}};}
}

const GOOFSPIEL_RANKS = Array.from({length: 13}, (_, index) => index + 1);
const GOOFSPIEL_TOTAL_POINTS = GOOFSPIEL_RANKS.reduce((sum, rank) => sum + rank, 0);

class GoofspielSession {
  #prizeOrder;
  #pendingAiBid;

  constructor(options = {}) {
    this.mode = String(options.mode ?? "basic").trim().toLowerCase();
    if (!["basic", "advanced"].includes(this.mode)) throw new Error("Goofspiel mode must be basic or advanced");
    this.start();
  }

  start() {
    this.#prizeOrder = shuffle(GOOFSPIEL_RANKS);
    this.playerCards = [...GOOFSPIEL_RANKS];
    this.aiCards = [...GOOFSPIEL_RANKS];
    this.round = 1;
    this.playerScore = 0;
    this.aiScore = 0;
    this.carriedPoints = 0;
    this.unclaimedPoints = 0;
    this.phase = "bidding";
    this.history = [];
    this.#pendingAiBid = this.chooseAiBid();
  }

  currentPrize() {
    return this.phase === "bidding" ? this.#prizeOrder[this.round - 1] : null;
  }

  pointsAtStake() {
    return this.carriedPoints + (this.currentPrize() ?? 0);
  }

  chooseAiBid() {
    const stake = this.pointsAtStake();
    const maxRank = GOOFSPIEL_RANKS.at(-1);
    const targetRank = Math.min(stake, maxRank);
    const rankWeight = (card) => 1 + 5 / (1 + Math.abs(card - targetRank)) ** 2;
    let weights = this.aiCards.map(rankWeight);
    if (this.mode === "advanced") {
      const opponentWeights = this.playerCards.map(rankWeight);
      const totalWeight = opponentWeights.reduce((sum, weight) => sum + weight, 0);
      const futureRounds = GOOFSPIEL_RANKS.length - this.round;
      // Unrevealed points are determined by the revealed cards, irrespective of hidden order.
      const futurePoints = GOOFSPIEL_TOTAL_POINTS - this.currentPrize()
        - this.history.reduce((sum, item) => sum + item.prize, 0);
      const reserve = futureRounds ? futurePoints / futureRounds : 0;
      const temperature = Math.max(1, stake / 5);
      weights = this.aiCards.map((card) => {
        const margin = this.playerCards.reduce((sum, opponent, index) =>
          sum + opponentWeights[index] * Math.sign(card - opponent), 0) / totalWeight;
        const score = stake * margin - reserve * card / maxRank;
        return Math.exp(score / temperature);
      });
    }
    let target = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
    for (let index = 0; index < weights.length; index += 1) {
      target -= weights[index];
      if (target < 0) return this.aiCards[index];
    }
    return this.aiCards.at(-1);
  }

  act(action, payload = {}) {
    if (action === "new_match" && this.phase === "finished") {
      this.start();
      return;
    }
    if (action !== "bid" || this.phase !== "bidding") throw new Error("illegal Goofspiel action");
    const card = payload.card;
    const playerBid = typeof card === "number" || typeof card === "string" ? Number(card) : NaN;
    if (!Number.isInteger(playerBid) || !this.playerCards.includes(playerBid)) {
      throw new Error("bid a card that remains in your hand");
    }
    const prize = this.currentPrize();
    const aiBid = this.#pendingAiBid;
    const stake = this.pointsAtStake();
    const last = this.round === GOOFSPIEL_RANKS.length;
    const outcome = playerBid > aiBid ? "player" : aiBid > playerBid ? "ai" : "tie";
    if (outcome === "player") this.playerScore += stake;
    if (outcome === "ai") this.aiScore += stake;
    this.carriedPoints = outcome === "tie" && !last ? stake : 0;
    this.unclaimedPoints = outcome === "tie" && last ? stake : 0;
    this.history.push({
      round: this.round, prize, pointsAtStake: stake,
      awardedPoints: outcome === "tie" ? 0 : stake,
      carriedPoints: this.carriedPoints, unclaimedPoints: this.unclaimedPoints,
      playerBid, aiBid, outcome, playerScore: this.playerScore, aiScore: this.aiScore,
    });
    this.playerCards = this.playerCards.filter((rank) => rank !== playerBid);
    this.aiCards = this.aiCards.filter((rank) => rank !== aiBid);
    if (last) {
      this.phase = "finished";
      this.#pendingAiBid = null;
    } else {
      this.round += 1;
      this.#pendingAiBid = this.chooseAiBid();
    }
  }

  snapshot() {
    const active = this.phase === "bidding";
    const winner = active ? null
      : this.playerScore > this.aiScore ? "player" : this.aiScore > this.playerScore ? "ai" : "tie";
    return {
      gameId: "goofspiel", mode: this.mode, phase: this.phase, roundNumber: this.round,
      roundsTotal: GOOFSPIEL_RANKS.length, currentPrize: this.currentPrize(),
      pointsAtStake: this.pointsAtStake(), carriedPoints: this.carriedPoints,
      unclaimedPoints: this.unclaimedPoints,
      playerCards: this.playerCards, aiCards: this.aiCards,
      playerScore: this.playerScore, aiScore: this.aiScore,
      history: this.history, lastRound: this.history.at(-1) ?? null, winner,
      legalActions: active ? ["bid"] : ["new_match"],
      strategyScope: this.mode === "basic" ? "thirteen_card_carryover_randomized_rank_heuristic"
        : "thirteen_card_carryover_inventory_heuristic",
      strategyEvidence: "heuristic",
      informationSet: {
        currentPrize: this.currentPrize(), playerRemaining: this.playerCards, aiRemaining: this.aiCards,
        aiCurrentBidHidden: active, unrevealedPrizeCount: GOOFSPIEL_RANKS.length - this.round,
        publicHistory: this.history,
      },
    };
  }
}

function createSession(gameId, options={}) {
  const factories={cases:CaseSession,worm:WormSession,pirates:PirateSession,"kuhn-poker":PokerSession,"e-card":ECardSession,"restricted-rps":RPSSession,blackjack:BlackjackSession,"liars-dice":LiarDiceSession,mastermind:MastermindSession,"guess-who":GuessWhoSession,battleship:BattleshipSession,"hidden-pursuit":HiddenPursuitSession,"love-letter":LoveLetterSession,investment:InvestmentSession,goofspiel:GoofspielSession};
  const Factory=factories[gameId]; if(!Factory)throw new Error("unknown or unavailable game"); const session=new Factory(options);session.gameId=gameId;return session;
}

function validateState(state, expectedGameId) {
  if (!state || typeof state !== "object" || Array.isArray(state)) throw new Error("playable session snapshots must be objects");
  if (typeof state.gameId !== "string" || !state.gameId) throw new Error("playable session snapshots need a non-empty gameId");
  if (state.gameId !== expectedGameId) throw new Error(`session returned gameId ${state.gameId}; expected ${expectedGameId}`);
  if (typeof state.phase !== "string" || !state.phase) throw new Error("playable session snapshots need a non-empty phase");
  if (!Array.isArray(state.legalActions) || state.legalActions.some(action=>typeof action!=="string"||!action) || new Set(state.legalActions).size!==state.legalActions.length) throw new Error("playable session snapshots need unique string legalActions");
  return state;
}

function requireLegalAction(session, action) {
  const state = validateState(session.snapshot(), session.gameId);
  if (typeof action !== "string" || !state.legalActions.includes(action)) throw new Error("action is not legal in the current game state");
}


const networkFetch = globalThis.fetch.bind(globalThis);

globalThis.fetch = async (input, init = {}) => {
  const target = new URL(typeof input === "string" ? input : input.url, globalThis.location.href);
  if (!target.pathname.startsWith("/api/")) return networkFetch(input, init);

  try {
    const method = String(init.method || (typeof input === "string" ? "GET" : input.method) || "GET").toUpperCase();
    if (method === "GET" && target.pathname === "/api/health") {
      return json({ status: "ok", service: "aip-static-browser", apiVersion: 5 });
    }
    if (method === "GET" && target.pathname === "/api/games") return json({ games: GAMES });
    if (method === "POST" && target.pathname === "/api/sessions") {
      const body = JSON.parse(String(init.body || "{}"));
      const session = createSession(body.gameId, body.options || {});
      const sessionId = crypto.randomUUID();
      const state = validateState(session.snapshot(), body.gameId);
      storeSession(sessionId, session);
      return json({ sessionId, state }, 201);
    }
    const match = target.pathname.match(/^\/api\/sessions\/([^/]+)\/actions$/);
    if (method === "POST" && match) {
      const session = sessions.get(match[1]);
      if (!session) throw new Error("unknown or expired session; restart the game");
      sessions.delete(match[1]);
      sessions.set(match[1], session);
      const body = JSON.parse(String(init.body || "{}"));
      requireLegalAction(session, body.action);
      session.act(body.action, body.payload || {});
      return json({ state: validateState(session.snapshot(), session.gameId) });
    }
    return json({ error: "not found" }, 404);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "operation failed" }, 400);
  }
};
