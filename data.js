window.BENCHMARK_DATA = {
  "lastUpdate": 1797950575456,
  "repoUrl": "https://github.com/ComPWA/policy",
  "entries": {
    "ComPWA policy benchmark results": [
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0391e316b53666a09f7e62cfcfed15593f6941d8",
          "message": "DX: implement benchmark for `check-dev-files` (#648)",
          "timestamp": "2026-07-12T15:56:16+02:00",
          "tree_id": "b7a01faa360c1c28228ea6be964e2d7a61cb5fb0",
          "url": "https://github.com/ComPWA/policy/commit/0391e316b53666a09f7e62cfcfed15593f6941d8"
        },
        "date": 1783864618308,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 0.42131729270677626,
            "unit": "iter/sec",
            "range": "stddev: 0.01727454353703041",
            "extra": "mean: 2.373508083599998 sec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2c0eaab37aa83a42b53449b658a2f9c728ee5b9",
          "message": "BREAK: return changes instead of raising (#628)\n\n* BREAK: rename `PrecommitError` to `PolicyError`\n* DX: assert on returned changes instead of `pytest.raises`\n* DX: collect and print modifications at the CLI boundary\n* ENH: load `pyproject.toml` once and thread it through checks\n* MAINT: remove `Executor` class",
          "timestamp": "2026-07-12T16:00:53+02:00",
          "tree_id": "b30b04983948001812595f4a00d53aa1b4061ad4",
          "url": "https://github.com/ComPWA/policy/commit/e2c0eaab37aa83a42b53449b658a2f9c728ee5b9"
        },
        "date": 1783864881427,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3163013871040008,
            "unit": "iter/sec",
            "range": "stddev: 0.01405104309672543",
            "extra": "mean: 759.7044338000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7cf996a539129919c309f0ed511cdd8188776775",
          "message": "ENH: manage file resources through `Session` (#649)\n\n* BREAK: require Session in resource helpers\n* DX: ignore Codex configuration\n* DX: run style before remaining CI tasks\n* MAINT: organize tests with pytest-describe",
          "timestamp": "2026-07-13T18:15:55+02:00",
          "tree_id": "5aad2071dbe95b285f495598df34d7b67f0289a0",
          "url": "https://github.com/ComPWA/policy/commit/7cf996a539129919c309f0ed511cdd8188776775"
        },
        "date": 1783959385695,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3968900964820015,
            "unit": "iter/sec",
            "range": "stddev: 0.0057228530515319774",
            "extra": "mean: 715.8759321999994 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf37396492becbd2feddffbecbaa6efc2b0cd9a0",
          "message": "ENH: normalize pre-commit repo spacing (#651)\n\n* ENH: move `poe benchmark` to test group\n* ENH: sort `ty` arguments\n* MAINT: upgrade lock files",
          "timestamp": "2026-07-13T21:09:24+02:00",
          "tree_id": "29af77a1fade2aeef6f069fa63d0f19364a8329e",
          "url": "https://github.com/ComPWA/policy/commit/bf37396492becbd2feddffbecbaa6efc2b0cd9a0"
        },
        "date": 1783969798060,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3680172518401166,
            "unit": "iter/sec",
            "range": "stddev: 0.0075022743339073225",
            "extra": "mean: 730.9849335999985 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9232f3590cb93fbb9b9766c83cc8ece6a5d2216b",
          "message": "ENH: derive `check-dev-files` trigger files (#652)\n\n* ENH: auto-fix pre-commit hook definition drift in self-check\n* ENH: dispatch hooks with decorator",
          "timestamp": "2026-07-14T10:36:01+02:00",
          "tree_id": "cf3ce83d1f35800176b16dc1f9a6406dae5bdfad",
          "url": "https://github.com/ComPWA/policy/commit/9232f3590cb93fbb9b9766c83cc8ece6a5d2216b"
        },
        "date": 1784018192147,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.848503662644743,
            "unit": "iter/sec",
            "range": "stddev: 0.0069964063894217485",
            "extra": "mean: 540.9781004000024 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bd66f56f479260d5dbbc61a436f31a873e60666",
          "message": "ENH: support `all-fast` and `all-slow` tasks (#653)",
          "timestamp": "2026-07-14T10:52:27+02:00",
          "tree_id": "619b845849e861eebd635ae40ac6cae87a159fc2",
          "url": "https://github.com/ComPWA/policy/commit/5bd66f56f479260d5dbbc61a436f31a873e60666"
        },
        "date": 1784019175137,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4073520435540947,
            "unit": "iter/sec",
            "range": "stddev: 0.005204299925724642",
            "extra": "mean: 710.5542671999984 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04c19ad92fa5c34a0366c35fbf0c40f5bbe06b5a",
          "message": "FEAT: add Tombi as default TOML formatter (#654)\n\n* BEHAVIOR: treat Tombi warnings as errors by default\n* BREAK: remove `Frequency` type alias\n* DOC: embed docstrings in JSON schema\n* ENH: define options through `Literal` instead of `Enum`\n* ENH: do not enforce non-multiline array\n* ENH: exclude lock files from being formatted with Tombi\n* ENH: run `check-dev-files` before formatters\n* ENH: standardize formatting with `to_toml_array()`\n* FEAT: generate JSON schema for `[tool.compwa.policy]`\n* FEAT: implement `--toml-formatter` argument\n* FEAT: implement `tombi-lint` pre-commit hook\n* FEAT: implement warnings as errors for Tombi\n* FIX: remove outdated Sphinx target remappings\n* FIX: run `tombi-format` on GitHub CI\n* MAINT: remove `more_itertools`\n* MAINT: remove `PackageManagerChoice` from `conda` module\n* MAINT: rename `builtins-ignorelist` to `ignorelist`",
          "timestamp": "2026-07-15T14:23:30+02:00",
          "tree_id": "c90d73f638a02e165fec61ae955bf97217f453b1",
          "url": "https://github.com/ComPWA/policy/commit/04c19ad92fa5c34a0366c35fbf0c40f5bbe06b5a"
        },
        "date": 1784118239971,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4455797594522541,
            "unit": "iter/sec",
            "range": "stddev: 0.009480490055423908",
            "extra": "mean: 691.7639745999977 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "827077dbf2be7b86b52f57d361edbd2b7119d77e",
          "message": "ENH: run `poe upgrade` over all `uv.lock` files (#656)",
          "timestamp": "2026-07-15T22:38:06+02:00",
          "tree_id": "25c117bd4dc7085f55a464f1554cda56f344d805",
          "url": "https://github.com/ComPWA/policy/commit/827077dbf2be7b86b52f57d361edbd2b7119d77e"
        },
        "date": 1784147920919,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.2623077020643658,
            "unit": "iter/sec",
            "range": "stddev: 0.00527488215279901",
            "extra": "mean: 792.1998719999962 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22f54d1ac4a317baf97ea96274fad2fad73c73c0",
          "message": "FEAT: implement `pixi run upgrade` task (#658)\n\n* FEAT: add Julia upgrade helper to `poe upgrade` task\n* MAINT: extract upgrade commands into `repo.upgrade` module",
          "timestamp": "2026-07-15T23:58:45+02:00",
          "tree_id": "da347d75bf50962d96afd1a64006847c8d1faddd",
          "url": "https://github.com/ComPWA/policy/commit/22f54d1ac4a317baf97ea96274fad2fad73c73c0"
        },
        "date": 1784152752622,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3033703776392982,
            "unit": "iter/sec",
            "range": "stddev: 0.007950089182055805",
            "extra": "mean: 767.24162000001 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1394f38830f5d67eb2b61d56e26dd7b7412589be",
          "message": "FIX: make TOML updates idempotent (#664)\n\n* FIX: do not sort TOML tables on export",
          "timestamp": "2026-07-16T13:57:46+02:00",
          "tree_id": "455bb07f8a2decaf07a747526a698c827b9a5fbc",
          "url": "https://github.com/ComPWA/policy/commit/1394f38830f5d67eb2b61d56e26dd7b7412589be"
        },
        "date": 1784203095521,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6982471258683058,
            "unit": "iter/sec",
            "range": "stddev: 0.007959393181731557",
            "extra": "mean: 588.8424510000008 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8e7dc3e36f727c3021722562be4db74e17f4f32",
          "message": "ENH: sort arrays in `policy` configuration (#662)",
          "timestamp": "2026-07-16T14:00:46+02:00",
          "tree_id": "3490371d8c61f692b313403b88f97c54e88d38c3",
          "url": "https://github.com/ComPWA/policy/commit/d8e7dc3e36f727c3021722562be4db74e17f4f32"
        },
        "date": 1784203282504,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4262575941688225,
            "unit": "iter/sec",
            "range": "stddev: 0.006342915842124159",
            "extra": "mean: 701.1356181999986 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e50fdca2d700d1e337b24463b2f96928d5f3880",
          "message": "FIX: remove obsolete license classifiers (#666)",
          "timestamp": "2026-07-16T17:36:30+02:00",
          "tree_id": "0a10157d2f5037400b43cbfce8379db4d24caa65",
          "url": "https://github.com/ComPWA/policy/commit/7e50fdca2d700d1e337b24463b2f96928d5f3880"
        },
        "date": 1784216224418,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.2190800701881641,
            "unit": "iter/sec",
            "range": "stddev: 0.011229849800128632",
            "extra": "mean: 820.2906638000002 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbc92260e33857748cdbfa1e257e981865713b6a",
          "message": "ENH: exclude certain dependencies for Jupyter (#660)\n\n* MAINT: sort keys in JSON schema alphabetically",
          "timestamp": "2026-07-16T17:38:50+02:00",
          "tree_id": "21ffef92442847a783c5490efabaa80d1e2c3dd8",
          "url": "https://github.com/ComPWA/policy/commit/dbc92260e33857748cdbfa1e257e981865713b6a"
        },
        "date": 1784216359049,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.2990652674337309,
            "unit": "iter/sec",
            "range": "stddev: 0.00873978292970227",
            "extra": "mean: 769.7842634000011 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eeabd21efcee28b47e0f98dbcbb278e918932aee",
          "message": "FEAT: implement `policy bootstrap` (#668)\n\n* DX: disable `ms-python.vscode-python-envs` extension\n* MAINT: promote `_characterization` module to public `characterization`",
          "timestamp": "2026-07-17T11:47:41+02:00",
          "tree_id": "2ed7f241dc081abfbff708ee0468b36f80a076cb",
          "url": "https://github.com/ComPWA/policy/commit/eeabd21efcee28b47e0f98dbcbb278e918932aee"
        },
        "date": 1784281692022,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5733323361007554,
            "unit": "iter/sec",
            "range": "stddev: 0.010031945098892778",
            "extra": "mean: 635.5936232000005 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3224fa0436d1e288a59b374f60e3f03da8be4f99",
          "message": "ENH: make order of `tool.tombi` table comply with `tombi` (#669)",
          "timestamp": "2026-07-17T12:21:10+02:00",
          "tree_id": "be1ef40c4c377701daa599ca96d8e5b304468edb",
          "url": "https://github.com/ComPWA/policy/commit/3224fa0436d1e288a59b374f60e3f03da8be4f99"
        },
        "date": 1784283695451,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6375998077575702,
            "unit": "iter/sec",
            "range": "stddev: 0.017980253606855186",
            "extra": "mean: 610.6498030000012 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a41ca0d5ae548902cecdf51e1285079c3ddf369",
          "message": "FIX: preserve custom Tombi schemas (#671)",
          "timestamp": "2026-07-21T21:40:40+02:00",
          "tree_id": "1fc02321c533778a5dd6d8bedd21a0be418cbb20",
          "url": "https://github.com/ComPWA/policy/commit/9a41ca0d5ae548902cecdf51e1285079c3ddf369"
        },
        "date": 1784662873544,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5062790971868336,
            "unit": "iter/sec",
            "range": "stddev: 0.021089610942680394",
            "extra": "mean: 663.887590200001 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a24795984f3e5111fd81fbcea9f01453be0bf1c",
          "message": "DOC: automatically generate TOML example (#673)\n\n* DOC: remove fullscreen button\n* DOC: split `check-dev-files` page into subpages\n* ENH: embed option documentation as tooltips",
          "timestamp": "2026-07-21T22:32:55+02:00",
          "tree_id": "29fff500388739f3c56b520540916188fecc5a15",
          "url": "https://github.com/ComPWA/policy/commit/3a24795984f3e5111fd81fbcea9f01453be0bf1c"
        },
        "date": 1784666003270,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6655335142780758,
            "unit": "iter/sec",
            "range": "stddev: 0.008783578135326292",
            "extra": "mean: 600.4082124000064 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9d3b180d911abc1aa8576c98c7fbe6d8708e4fa",
          "message": "FIX: keep `repos` round-trippable when sorting (#675)\n\n* ENH: print link to ComPWA/policy config documentation\n* FIX: key pre-commit repo separator on the repo index",
          "timestamp": "2026-07-26T14:28:24+02:00",
          "tree_id": "7549b7743ec67906fa2ca6989dfe3f6b9d303dbe",
          "url": "https://github.com/ComPWA/policy/commit/c9d3b180d911abc1aa8576c98c7fbe6d8708e4fa"
        },
        "date": 1785068933954,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6807938928485662,
            "unit": "iter/sec",
            "range": "stddev: 0.00960884181565183",
            "extra": "mean: 594.9569452000005 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6bed59e6083d5124757f2ace42118a34d711a137",
          "message": "BEHAVIOR: use Ruff rule names, not codes (#677)\n\n* BEHAVIOR: ignore `builtin-variable-shadowing` in `docs/conf.py`\n* MAINT: migrate `noqa` comments to `ruff: ignore` syntax",
          "timestamp": "2026-07-26T15:33:06+02:00",
          "tree_id": "d499d6d77af479dd7952c812fa93f11685232cf5",
          "url": "https://github.com/ComPWA/policy/commit/6bed59e6083d5124757f2ace42118a34d711a137"
        },
        "date": 1785072811869,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.886755128541839,
            "unit": "iter/sec",
            "range": "stddev: 0.007731052287813556",
            "extra": "mean: 530.0104846000024 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6d49963ac960b07670af3477c7e9e635e6e998d",
          "message": "FIX: do not set `language_version` in cspell hook (#679)",
          "timestamp": "2026-07-30T17:10:42+02:00",
          "tree_id": "abd1848179444441306d7954cd739955273d6f52",
          "url": "https://github.com/ComPWA/policy/commit/b6d49963ac960b07670af3477c7e9e635e6e998d"
        },
        "date": 1785424278159,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6099194856822612,
            "unit": "iter/sec",
            "range": "stddev: 0.005023862911760982",
            "extra": "mean: 621.1490754000124 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de3155f252663b0d7a2ed223b46b421b96cb9463",
          "message": "FEAT: use `lychee` for `linkcheck` in Quarto repos (#681)\n\n* FEAT: update `linkcheck` job for Quarto projects\n\n* FIX: use correct shell command\n\n* ENH: install `lychee-bin` into dev dependencies\n\n* ENH: implement `lychee` for Pixi, too\n\n* FIX: expand Poe task shorthand notations before reading\n\n* FIX: look up dependencies in the group that runs the task\n\n* FIX: match lychee in commands defined as an array\n\n* FIX: only configure lychee for Quarto-documented repositories\n\n* MAINT: drop unreachable comparison in linkcheck policy",
          "timestamp": "2026-08-29T20:55:44+02:00",
          "tree_id": "c14caf6190d4e0c5671841c8946aec603d96c46d",
          "url": "https://github.com/ComPWA/policy/commit/de3155f252663b0d7a2ed223b46b421b96cb9463"
        },
        "date": 1788029770404,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.0793885841663293,
            "unit": "iter/sec",
            "range": "stddev: 0.010014212111308082",
            "extra": "mean: 480.9105943999981 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "667b75c964c466ff5410ce08595825476dc0da45",
          "message": "ENH: make release tag prefix configurable (#686)\n\n* MAINT: use Jinja for release drafter",
          "timestamp": "2026-08-31T14:51:35+02:00",
          "tree_id": "4b18d0326131ddd3a14b3b7621283fcd5458e30d",
          "url": "https://github.com/ComPWA/policy/commit/667b75c964c466ff5410ce08595825476dc0da45"
        },
        "date": 1788180722220,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.120911461446028,
            "unit": "iter/sec",
            "range": "stddev: 0.006286012117212973",
            "extra": "mean: 471.4954010000042 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0963a93916e6472f1318cae2906ec8c5beb1ee3",
          "message": "FIX: resolve generated action references to self (#688)\n\n* BEHAVIOR: add `repository` argument to workflow writers\n* DX: pin GitHub Actions workflows to their release SHAs\n* FEAT: add `resolve_self_references()` helper\n* FIX: quote `coverage-python-version` in CI workflow",
          "timestamp": "2026-08-31T21:08:43+02:00",
          "tree_id": "963d464f3afef26fafd6b1344cd312b7ea3babf8",
          "url": "https://github.com/ComPWA/policy/commit/b0963a93916e6472f1318cae2906ec8c5beb1ee3"
        },
        "date": 1788203350078,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6468271289019811,
            "unit": "iter/sec",
            "range": "stddev: 0.00830728288743238",
            "extra": "mean: 607.2282769999958 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a4c37be1089e0b9f9846c8d163fac3438c5b43e",
          "message": "FEAT: configurable release name template (#690)",
          "timestamp": "2026-09-01T12:13:12+02:00",
          "tree_id": "fbd2d0e2c55f296e6f83261dfb9421475b3ec0cc",
          "url": "https://github.com/ComPWA/policy/commit/2a4c37be1089e0b9f9846c8d163fac3438c5b43e"
        },
        "date": 1788257617616,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8841380812343245,
            "unit": "iter/sec",
            "range": "stddev: 0.00581517519852993",
            "extra": "mean: 530.7466634000023 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c78e242583bf2d5eccdaf4ab8fc91ce0f6a7338a",
          "message": "DX: use `ComPWA/policy@` prefix in release titles (#691)",
          "timestamp": "2026-09-01T12:25:55+02:00",
          "tree_id": "9637827d78bafe9c4f80076a158b0e11a9466ca5",
          "url": "https://github.com/ComPWA/policy/commit/c78e242583bf2d5eccdaf4ab8fc91ce0f6a7338a"
        },
        "date": 1788258379540,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6611870722215918,
            "unit": "iter/sec",
            "range": "stddev: 0.012978000817275601",
            "extra": "mean: 601.9791609999999 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f8b7d0d525bbaea17860ab891ddb3c2ecf175c9",
          "message": "DX: title releases by version only (#693)",
          "timestamp": "2026-09-01T13:58:03+02:00",
          "tree_id": "32491ba70286aca3adf5164af728acbbdb77a1e1",
          "url": "https://github.com/ComPWA/policy/commit/0f8b7d0d525bbaea17860ab891ddb3c2ecf175c9"
        },
        "date": 1788263910894,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5844072494786932,
            "unit": "iter/sec",
            "range": "stddev: 0.005619167600980751",
            "extra": "mean: 631.1508611999998 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": false,
          "id": "84b4a60858e9a37111c2b6d39adc22bfa3a17789",
          "message": "MAINT: upgrade lock files (#696)\n\n* DOC: fix pre-commit configuration filename in CLI help\n* MAINT: adapt type annotations and lint settings to updated tools",
          "timestamp": "2026-09-11T14:57:34+02:00",
          "tree_id": "0a7b7d592d4fb43ca7eb641d83902fdbe5d3c6af",
          "url": "https://github.com/ComPWA/policy/commit/84b4a60858e9a37111c2b6d39adc22bfa3a17789"
        },
        "date": 1789131481347,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.152648826459329,
            "unit": "iter/sec",
            "range": "stddev: 0.005555899566434148",
            "extra": "mean: 464.54395519997433 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6a472332047fb0ae6407e63a494bfce5cb4ee2e",
          "message": "ENH: switch to `prek` (#695)\n\n* DOC: unwrap hard-wrapped Markdown under docs\n* ENH: run `prek autoupdate` without `-j` flag\n* FIX: keep upgrade task field ordering consistent\n* MAINT: remove redundant `.gitignore` exceptions",
          "timestamp": "2026-09-11T16:08:08+02:00",
          "tree_id": "724c574d566f17e5cefb1dd67c7fdd5635242abe",
          "url": "https://github.com/ComPWA/policy/commit/f6a472332047fb0ae6407e63a494bfce5cb4ee2e"
        },
        "date": 1789135723089,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.137435665842227,
            "unit": "iter/sec",
            "range": "stddev: 0.007148180100936989",
            "extra": "mean: 467.85033859999885 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a1020244ef1cabbdd3e65b2e4e6dffce9d4312f",
          "message": "ENH: migrate `style` task to `prek` (#701)",
          "timestamp": "2026-09-15T10:53:25+02:00",
          "tree_id": "db990620b6dc171e21f4084c363057dff7dc04ba",
          "url": "https://github.com/ComPWA/policy/commit/4a1020244ef1cabbdd3e65b2e4e6dffce9d4312f"
        },
        "date": 1789462433961,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.315292210918384,
            "unit": "iter/sec",
            "range": "stddev: 0.004557328842385588",
            "extra": "mean: 431.9109248000018 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a77116ce59e05ac80dc5f69d05af73be56c9a1f9",
          "message": "MAINT: replace `rtoml` with `tomli` and `tomli-w` (#716)",
          "timestamp": "2026-10-09T14:21:06+02:00",
          "tree_id": "0314b92b272931bf769b2c6b33225157e40b29df",
          "url": "https://github.com/ComPWA/policy/commit/a77116ce59e05ac80dc5f69d05af73be56c9a1f9"
        },
        "date": 1791548490114,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.599372616534751,
            "unit": "iter/sec",
            "range": "stddev: 0.011189714007450217",
            "extra": "mean: 625.2451678000028 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3bbdc2ea44b047819ec534268236f12d098b336",
          "message": "MAINT: upgrade lock files (#705)\n\n* DOC: update copyright in documentation footer\n* MAINT: fix `ty` diagnostics",
          "timestamp": "2026-10-09T12:35:37Z",
          "tree_id": "9dec471442e43a54ea96d2215bb8153a5dbb6ae9",
          "url": "https://github.com/ComPWA/policy/commit/d3bbdc2ea44b047819ec534268236f12d098b336"
        },
        "date": 1791549362854,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4761746118825216,
            "unit": "iter/sec",
            "range": "stddev: 0.007811804667533894",
            "extra": "mean: 677.4266349999948 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c8480633142ad5f039fec543fd3b4a86ff6bd13",
          "message": "BEHAVIOR: support Python 3.15 (#717)\n\n* DX: test this package on Python 3.15",
          "timestamp": "2026-10-09T15:02:01+02:00",
          "tree_id": "bb9813b9ce542c749ada52bbba3187efc5650bec",
          "url": "https://github.com/ComPWA/policy/commit/7c8480633142ad5f039fec543fd3b4a86ff6bd13"
        },
        "date": 1791550947939,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.3587549412997046,
            "unit": "iter/sec",
            "range": "stddev: 0.012719074522235583",
            "extra": "mean: 423.9524770000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "204df3ff29c83ba224e1c1e8a3264256ffd909d8",
          "message": "BEHAVIOR: upgrade every nested uv lock file (#718)",
          "timestamp": "2026-10-09T15:29:46+02:00",
          "tree_id": "286eb5ed5b5db26691eab8b1657228d27e85a4f3",
          "url": "https://github.com/ComPWA/policy/commit/204df3ff29c83ba224e1c1e8a3264256ffd909d8"
        },
        "date": 1791552612337,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4599744742150829,
            "unit": "iter/sec",
            "range": "stddev: 0.015256695305897142",
            "extra": "mean: 684.9434820000013 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b9cd213deccebc84c395805fbba23effad2ce27",
          "message": "BEHAVIOR: preserve Pixi dependency constraints (#719)",
          "timestamp": "2026-10-09T15:43:17+02:00",
          "tree_id": "c1f963391364de3053a13aa84a3859202fef59c3",
          "url": "https://github.com/ComPWA/policy/commit/2b9cd213deccebc84c395805fbba23effad2ce27"
        },
        "date": 1791553426884,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.0586957868537823,
            "unit": "iter/sec",
            "range": "stddev: 0.00880540569780036",
            "extra": "mean: 485.7444244000021 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "34b1e0de847ccd22b5ee26ea0a29596992b26422",
          "message": "BEHAVIOR: use conda-forge `lychee` in Pixi (#720)",
          "timestamp": "2026-10-09T16:09:24+02:00",
          "tree_id": "f9204e735610be4f270baf5013c9530d462e06ba",
          "url": "https://github.com/ComPWA/policy/commit/34b1e0de847ccd22b5ee26ea0a29596992b26422"
        },
        "date": 1791554994328,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6477804486995271,
            "unit": "iter/sec",
            "range": "stddev: 0.0265672087195446",
            "extra": "mean: 606.8769664000001 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79811ca34041c30ca10f6ac53f61aa47dd4891c8",
          "message": "BEHAVIOR: configure lychee through TOML (#721)",
          "timestamp": "2026-10-09T16:36:03+02:00",
          "tree_id": "bac8cf805e9d903843bd4440a7222d1e9c531777",
          "url": "https://github.com/ComPWA/policy/commit/79811ca34041c30ca10f6ac53f61aa47dd4891c8"
        },
        "date": 1791556606655,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.634466866331874,
            "unit": "iter/sec",
            "range": "stddev: 0.011481379071452495",
            "extra": "mean: 611.8202948000004 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7623825cf4acc8b3698212f13b174c499cc60de",
          "message": "BEHAVIOR: use Poe linkcheck for `pixi+uv` (#722)",
          "timestamp": "2026-10-09T16:49:11+02:00",
          "tree_id": "ec074fddbd9d1a49dfb024d65e6f2bc878a4f4ff",
          "url": "https://github.com/ComPWA/policy/commit/b7623825cf4acc8b3698212f13b174c499cc60de"
        },
        "date": 1791557379830,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5206554862114396,
            "unit": "iter/sec",
            "range": "stddev: 0.013991535991232457",
            "extra": "mean: 657.611147999998 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26dbf3d9d8db2ba33c8130137e2f533c57b1ff1a",
          "message": "BEHAVIOR: set version-branch permissions (#723)",
          "timestamp": "2026-10-09T17:17:12+02:00",
          "tree_id": "f97d367f6a20df650e0eb3e5cdd49dd11602a94c",
          "url": "https://github.com/ComPWA/policy/commit/26dbf3d9d8db2ba33c8130137e2f533c57b1ff1a"
        },
        "date": 1791559058027,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.513360887746771,
            "unit": "iter/sec",
            "range": "stddev: 0.014295080074767418",
            "extra": "mean: 660.7809201999999 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3bdaf2435adedf2e1cb8e9dcc2ba3d19f1979e4",
          "message": "BREAK: drop support for Python 3.10 (#724)\n\n* BEHAVIOR: run macOS test job on Python 3.11 by default\n* MAINT: import `Self` and `NotRequired` from `typing`",
          "timestamp": "2026-10-09T18:01:48+02:00",
          "tree_id": "351bde86b4d2466c2d9e25502a793eabe1314b0a",
          "url": "https://github.com/ComPWA/policy/commit/a3bdaf2435adedf2e1cb8e9dcc2ba3d19f1979e4"
        },
        "date": 1791561739594,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5666516238657737,
            "unit": "iter/sec",
            "range": "stddev: 0.024740831567758224",
            "extra": "mean: 638.3040011999996 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "236312689a32ad00fdef6d738e80eb38e8687dbb",
          "message": "BEHAVIOR: develop on Python 3.14 by default (#725)\n\n* BREAK: drop support for Python 3.10\n\n* BEHAVIOR: upgrade developer environment to Python 3.14",
          "timestamp": "2026-10-09T18:13:06+02:00",
          "tree_id": "ae678261b251538aa34191d8c04eaa380c8f50c6",
          "url": "https://github.com/ComPWA/policy/commit/236312689a32ad00fdef6d738e80eb38e8687dbb"
        },
        "date": 1791562412735,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.213787549974412,
            "unit": "iter/sec",
            "range": "stddev: 0.04968287413798666",
            "extra": "mean: 451.7145288000009 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25a8df0940d6de534e887b2d7f8b7f24c2d26d67",
          "message": "FIX: fall back to latest supported dev Python (#729)\n\nFIX: fall back to latest supported developer Python version",
          "timestamp": "2026-10-09T19:25:23+02:00",
          "tree_id": "32d65fb93ff9a5602cbc391b005cb4df8a9cf328",
          "url": "https://github.com/ComPWA/policy/commit/25a8df0940d6de534e887b2d7f8b7f24c2d26d67"
        },
        "date": 1791566753855,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.7331446150522458,
            "unit": "iter/sec",
            "range": "stddev: 0.007915009236057547",
            "extra": "mean: 576.9858967999937 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9cef042ca9f3148b20de89f9e28e5aa91f3e478",
          "message": "FIX: stop creating Poe config for `pixi+uv` repos (#730)\n\n* BEHAVIOR: configure `pixi+uv` link checking in Pixi if Poe is not used",
          "timestamp": "2026-10-09T19:40:02+02:00",
          "tree_id": "ecaed18ca59be5748501a2be557b703544a87656",
          "url": "https://github.com/ComPWA/policy/commit/a9cef042ca9f3148b20de89f9e28e5aa91f3e478"
        },
        "date": 1791567633293,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5597169565792133,
            "unit": "iter/sec",
            "range": "stddev: 0.01629101277860649",
            "extra": "mean: 641.1419686000016 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d29eaacc4266ab05561ad5451cfc6d2a4430e73f",
          "message": "BREAK: require `excluded-python-versions` to be an array (#734)\n\n* BREAK: require `excluded-python-versions` to be an array",
          "timestamp": "2026-10-09T19:42:58+02:00",
          "tree_id": "bd96dfd4ca11487563d46a7b7a39b4fe76dae61c",
          "url": "https://github.com/ComPWA/policy/commit/d29eaacc4266ab05561ad5451cfc6d2a4430e73f"
        },
        "date": 1791567807749,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5898810289577718,
            "unit": "iter/sec",
            "range": "stddev: 0.009255398794151956",
            "extra": "mean: 628.9778805999958 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "868570edc9c2e995f6a5dfe0843a33ea3f309097",
          "message": "FEAT: allow configuring Dependabot package ecosystems (#737)",
          "timestamp": "2026-10-10T11:10:26+02:00",
          "tree_id": "fc6244ed7dba00beb7150e2e5d1cf5f5e5cb5991",
          "url": "https://github.com/ComPWA/policy/commit/868570edc9c2e995f6a5dfe0843a33ea3f309097"
        },
        "date": 1791623452276,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9999981976016201,
            "unit": "iter/sec",
            "range": "stddev: 0.009219517112226903",
            "extra": "mean: 500.0004506000011 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18d2318e599467bad7f40900ad3484ea9400409a",
          "message": "MAINT: remove obsolete `multiDiffEditor` setting (#741)",
          "timestamp": "2026-10-16T14:33:36+02:00",
          "tree_id": "8eba1efc8f36a4c588e9f633c78d0961c3eede29",
          "url": "https://github.com/ComPWA/policy/commit/18d2318e599467bad7f40900ad3484ea9400409a"
        },
        "date": 1792154039311,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.620074325115631,
            "unit": "iter/sec",
            "range": "stddev: 0.009870674825650523",
            "extra": "mean: 381.6685619999987 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec9a18d34e0ad2a0edc48117a04a333509903c20",
          "message": "ENH: recommend Quarto VS Code extension (#743)",
          "timestamp": "2026-10-16T15:01:18+02:00",
          "tree_id": "f5d164f2b449af2bb5c0a73bcc47533a2d41c227",
          "url": "https://github.com/ComPWA/policy/commit/ec9a18d34e0ad2a0edc48117a04a333509903c20"
        },
        "date": 1792155745049,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9986285347038606,
            "unit": "iter/sec",
            "range": "stddev: 0.015220308216934169",
            "extra": "mean: 500.3431016000036 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3da5205ad5658860012b5ba08ac3a14a85d51b69",
          "message": "ENH: preserve custom jobs in the CI workflow (#746)\n\n* ENH: apply `keep-workflow` to all managed workflows",
          "timestamp": "2026-10-20T16:25:36+02:00",
          "tree_id": "005927cccb0143a7c8410c772ef93ce5ebbd9850",
          "url": "https://github.com/ComPWA/policy/commit/3da5205ad5658860012b5ba08ac3a14a85d51b69"
        },
        "date": 1792506363773,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.135865566338435,
            "unit": "iter/sec",
            "range": "stddev: 0.026675945328540198",
            "extra": "mean: 468.1942608000014 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "351a1ccf7ddb5f5a5979717b9ec6758ee8a99db5",
          "message": "ENH: ignore temporary nbQA files (#748)\n\n* MAINT: extract shared helper for adding .gitignore patterns",
          "timestamp": "2026-10-22T10:24:36+02:00",
          "tree_id": "60193dc676ccfe2b770c7096e03b9727113a6325",
          "url": "https://github.com/ComPWA/policy/commit/351a1ccf7ddb5f5a5979717b9ec6758ee8a99db5"
        },
        "date": 1792657503554,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5314559811931858,
            "unit": "iter/sec",
            "range": "stddev: 0.006572500664596235",
            "extra": "mean: 652.9733876000023 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "477e6b30485caad28d17546920af4f7fc7779fe1",
          "message": "ENH: use native uv support on Read the Docs (#750)\n\n* ENH: fail Sphinx builds on warnings",
          "timestamp": "2026-10-26T11:27:22+01:00",
          "tree_id": "d4140993db137c0155a67d96d9b41cb2cfd23250",
          "url": "https://github.com/ComPWA/policy/commit/477e6b30485caad28d17546920af4f7fc7779fe1"
        },
        "date": 1793010466227,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5308586715922088,
            "unit": "iter/sec",
            "range": "stddev: 0.011844813205637498",
            "extra": "mean: 653.2281643999994 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b631e2e31ad03718b003cd853395cd4286b0d56",
          "message": "FIX: avoid empty Poe group headers when migrating tasks (#754)",
          "timestamp": "2026-10-26T17:58:04+01:00",
          "tree_id": "3b797754f26e41593f0c8ea2808e5bc6f8540187",
          "url": "https://github.com/ComPWA/policy/commit/3b631e2e31ad03718b003cd853395cd4286b0d56"
        },
        "date": 1793033909544,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9937672133362736,
            "unit": "iter/sec",
            "range": "stddev: 0.04658399802048362",
            "extra": "mean: 501.5630678000008 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bae1fd43347c3481d250d3a0aae4600bda2efb3c",
          "message": "ENH: add `linkcheck` to the `all` task (#756)",
          "timestamp": "2026-10-26T20:20:21+01:00",
          "tree_id": "36643c8b64a084fb44a00d51d8f87a2c47a72d40",
          "url": "https://github.com/ComPWA/policy/commit/bae1fd43347c3481d250d3a0aae4600bda2efb3c"
        },
        "date": 1793042448879,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.566200550138673,
            "unit": "iter/sec",
            "range": "stddev: 0.018478929436424082",
            "extra": "mean: 638.4878359999675 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b93e26915179cda85978cd2cff822ca30bfd0db7",
          "message": "DX: recommend GitHub Pull Requests extension (#762)\n\n* MAINT: pin pytest below 9.2 for pytest-benchmark",
          "timestamp": "2026-10-29T13:33:28+01:00",
          "tree_id": "ad98ccdfd066fb58905871d3fa7a6aec8ea42879",
          "url": "https://github.com/ComPWA/policy/commit/b93e26915179cda85978cd2cff822ca30bfd0db7"
        },
        "date": 1793277231492,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.3599716720139567,
            "unit": "iter/sec",
            "range": "stddev: 0.020724758891552918",
            "extra": "mean: 423.73389979999985 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "13b288485d06073a8a085588001fe63c3d602f57",
          "message": "MAINT: render settings with sphinx-config-schema (#763)\n\n* DX: add docstrfmt hook and configuration\n* DX: check links with lychee\n* DX: remove Rewrap extension from recommendations\n* DX: run local hooks through uv\n* MAINT: clean up intersphinx links and inventories\n* MAINT: upgrade lock files",
          "timestamp": "2026-10-30T00:36:55+01:00",
          "tree_id": "7649b0e33ec50e881be66553f40cd14c7ceeb4ba",
          "url": "https://github.com/ComPWA/policy/commit/13b288485d06073a8a085588001fe63c3d602f57"
        },
        "date": 1793317042877,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5434027523459288,
            "unit": "iter/sec",
            "range": "stddev: 0.01362395928604094",
            "extra": "mean: 647.9190208000006 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dec68d58fad09ae280e6be5b09c966ebc986f1bc",
          "message": "MAINT: update template actions with Renovate (#767)\n\n* FIX: do not wrap long lines when writing YAML files",
          "timestamp": "2026-10-30T12:30:35+01:00",
          "tree_id": "ef33290de8328f1d4ee3f6224cc5fe51cb717478",
          "url": "https://github.com/ComPWA/policy/commit/dec68d58fad09ae280e6be5b09c966ebc986f1bc"
        },
        "date": 1793359862613,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6289297458951633,
            "unit": "iter/sec",
            "range": "stddev: 0.006930247140293946",
            "extra": "mean: 613.900017800006 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "515332484caddbcde2a6cd3867a27ea569c46825",
          "message": "ENH: remove SchemaStore-covered yaml.schemas (#769)",
          "timestamp": "2026-10-30T16:11:17+01:00",
          "tree_id": "14d94141cd2fbfda4743a040dfa1558cdff2a4d8",
          "url": "https://github.com/ComPWA/policy/commit/515332484caddbcde2a6cd3867a27ea569c46825"
        },
        "date": 1793373101218,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.397568267727086,
            "unit": "iter/sec",
            "range": "stddev: 0.009271556339567198",
            "extra": "mean: 417.0892706000018 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "582fb3c6c1b24b86fffc77f441828f08dafa0e59",
          "message": "BEHAVIOR: stop forwarding `CODECOV_TOKEN` (#771)",
          "timestamp": "2026-11-02T09:11:46+01:00",
          "tree_id": "793ccd33b991f36e7e4b1fdd0077ecab2bb09e0f",
          "url": "https://github.com/ComPWA/policy/commit/582fb3c6c1b24b86fffc77f441828f08dafa0e59"
        },
        "date": 1793607130125,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4684136640902834,
            "unit": "iter/sec",
            "range": "stddev: 0.010702736940899895",
            "extra": "mean: 681.0070108000004 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "17ee35d8f301d030ced5be27418ed6821427f50c",
          "message": "FEAT: migrate `coverage` floors to config (#774)\n\n* BEHAVIOR: move Codecov project target to coverage `fail_under`\n* MAINT: remove default settings from `codecov.yml`",
          "timestamp": "2026-11-02T11:34:28+01:00",
          "tree_id": "b44a99de95c048c865672331f696bb61b5cbb12c",
          "url": "https://github.com/ComPWA/policy/commit/17ee35d8f301d030ced5be27418ed6821427f50c"
        },
        "date": 1793615702278,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3527774570244775,
            "unit": "iter/sec",
            "range": "stddev: 0.021017771125090026",
            "extra": "mean: 739.2198877999974 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a23e45212756cfa4ee960410a8d8c1ea93dccfc6",
          "message": "FEAT: install `docstrfmt` in Python repositories (#772)",
          "timestamp": "2026-11-02T15:52:40+01:00",
          "tree_id": "5535ee99f1cc8623beba2b1ffe44967019a0717c",
          "url": "https://github.com/ComPWA/policy/commit/a23e45212756cfa4ee960410a8d8c1ea93dccfc6"
        },
        "date": 1793631189207,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5026012007212821,
            "unit": "iter/sec",
            "range": "stddev: 0.013255933162295267",
            "extra": "mean: 665.5125788000021 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f63e820f9a1794d07fa7c43a556c4882a6eac27",
          "message": "FIX: restore Ruff hook file type defaults (#779)\n\n* MAINT: align test group names with tested functions",
          "timestamp": "2026-11-06T11:19:00+01:00",
          "tree_id": "335f62de44a8207295c401676024ec8b67c4a6c7",
          "url": "https://github.com/ComPWA/policy/commit/2f63e820f9a1794d07fa7c43a556c4882a6eac27"
        },
        "date": 1793960368810,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.530027479948391,
            "unit": "iter/sec",
            "range": "stddev: 0.00954705507326289",
            "extra": "mean: 653.5830324000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c1bd795141967c40118cf421c70f82ffeb6c5aa",
          "message": "MAINT: tighten collection parameter types (#781)\n\n* DOC: link collection aliases and resolve Sphinx references",
          "timestamp": "2026-11-06T14:05:02+01:00",
          "tree_id": "6cad74abe4352a326b5baa67476b2ffe91c60beb",
          "url": "https://github.com/ComPWA/policy/commit/8c1bd795141967c40118cf421c70f82ffeb6c5aa"
        },
        "date": 1793970332920,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4564746973280667,
            "unit": "iter/sec",
            "range": "stddev: 0.014957860011980935",
            "extra": "mean: 686.5893392000017 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8aa2596c6718b80710ada9e14a264a37ad30f2b6",
          "message": "MAINT: align dependency argument names (#784)",
          "timestamp": "2026-11-06T15:36:31+01:00",
          "tree_id": "0bd85916b85a5ffd7638b0acf0202bd7e3ed0c21",
          "url": "https://github.com/ComPWA/policy/commit/8aa2596c6718b80710ada9e14a264a37ad30f2b6"
        },
        "date": 1793975819696,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.1432586937020597,
            "unit": "iter/sec",
            "range": "stddev: 0.012904153643414377",
            "extra": "mean: 466.5792342000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "845cdcf9862bd7bfec57a18c769b3ef4faa33143",
          "message": "ENH: move ty and Ruff dependencies into dev (#785)\n\n* BREAK: make the has_dependency config argument positional-only",
          "timestamp": "2026-11-06T16:25:59+01:00",
          "tree_id": "d48951e3bf6628ed07107d29e01e1498657b8430",
          "url": "https://github.com/ComPWA/policy/commit/845cdcf9862bd7bfec57a18c769b3ef4faa33143"
        },
        "date": 1793978788421,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4240633294724787,
            "unit": "iter/sec",
            "range": "stddev: 0.015975997243732096",
            "extra": "mean: 702.2159613999988 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9615c42345af074fc7e17b688b2faaae31b6ddd3",
          "message": "ENH: consolidate VS Code language formatters (#789)",
          "timestamp": "2026-11-06T21:38:00+01:00",
          "tree_id": "236b94b02f4f492424091cfbaff68728382451e0",
          "url": "https://github.com/ComPWA/policy/commit/9615c42345af074fc7e17b688b2faaae31b6ddd3"
        },
        "date": 1793997508310,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4153479383281433,
            "unit": "iter/sec",
            "range": "stddev: 0.0061265768665915345",
            "extra": "mean: 706.5400478000015 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be0fe55729e09531e6838ecf258d66de73f8ae78",
          "message": "BEHAVIOR: enforce a shared lychee configuration (#752)",
          "timestamp": "2026-11-06T23:34:09+01:00",
          "tree_id": "00ab57f7676511112ae85a254ae9787faaa030a2",
          "url": "https://github.com/ComPWA/policy/commit/be0fe55729e09531e6838ecf258d66de73f8ae78"
        },
        "date": 1794004472780,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.985299399536111,
            "unit": "iter/sec",
            "range": "stddev: 0.010698955601934384",
            "extra": "mean: 503.70236360000007 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89c97f27dfb94f313bad58cfb40c458528ac608b",
          "message": "FIX: link Pixi badge to `pixi.prefix.dev` (#791)",
          "timestamp": "2026-11-09T11:57:09+01:00",
          "tree_id": "a942d68f029beb4b08319dfcc5cd1bfdba335eff",
          "url": "https://github.com/ComPWA/policy/commit/89c97f27dfb94f313bad58cfb40c458528ac608b"
        },
        "date": 1794221855065,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.50670481881528,
            "unit": "iter/sec",
            "range": "stddev: 0.009711087840536588",
            "extra": "mean: 663.7000078000007 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05e15967b80463bb168ab726fa2ef5f80e7389c1",
          "message": "FIX: pass `--all-extras` only if there are extras (#793)",
          "timestamp": "2026-11-09T12:10:07+01:00",
          "tree_id": "cb0fb4f50c3cd176d4cb97e820615fce8b099f83",
          "url": "https://github.com/ComPWA/policy/commit/05e15967b80463bb168ab726fa2ef5f80e7389c1"
        },
        "date": 1794222640760,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4525218264899042,
            "unit": "iter/sec",
            "range": "stddev: 0.012627481182219697",
            "extra": "mean: 688.4578129999966 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc0fa2429eb8e291a5475392515d00faca128ced",
          "message": "DX: use the direnv `uv layout` (#739)\n\n* DX: run direnv check on uv.lock changes\n* DX: run uv lock when uv.lock is not committed",
          "timestamp": "2026-11-09T13:38:11+01:00",
          "tree_id": "85922c8a14d834f2e9f161fd1925d8893a5c0a4f",
          "url": "https://github.com/ComPWA/policy/commit/fc0fa2429eb8e291a5475392515d00faca128ced"
        },
        "date": 1794227916880,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.497253206494041,
            "unit": "iter/sec",
            "range": "stddev: 0.00725659596325917",
            "extra": "mean: 667.8897033999973 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70bcd011330ad4f1c7b55fc0df3cd78766228013",
          "message": "FEAT: add options to set the runner images (#765)\n\n* ENH: validate runner labels and automate monthly updates\n* MAINT: update ComPWA/actions to v4.1.8",
          "timestamp": "2026-11-09T14:00:57+01:00",
          "tree_id": "c20a950bc22755c1765bcbea1f3a5840003ef44f",
          "url": "https://github.com/ComPWA/policy/commit/70bcd011330ad4f1c7b55fc0df3cd78766228013"
        },
        "date": 1794229285763,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5047130000646274,
            "unit": "iter/sec",
            "range": "stddev: 0.007894825510675064",
            "extra": "mean: 664.5785607999997 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "041a3f544831b0a2b59a7721d92bb1ce42062fe4",
          "message": "BEHAVIOR: make Dependabot assignees configurable (#795)\n\n* DX: route reviews and Renovate assignees through CODEOWNERS",
          "timestamp": "2026-11-09T15:02:17+01:00",
          "tree_id": "b1512850e6f43f533c2af2a05533c487e905b319",
          "url": "https://github.com/ComPWA/policy/commit/041a3f544831b0a2b59a7721d92bb1ce42062fe4"
        },
        "date": 1794232968396,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.7269333162069376,
            "unit": "iter/sec",
            "range": "stddev: 0.018376469574759986",
            "extra": "mean: 579.0611546000022 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "04f3f7eb0d47bcdb0192587f37a115730ec3b0c8",
          "message": "FEAT: support the shared `autofix.ci` workflow (#797)",
          "timestamp": "2026-11-09T16:30:11+01:00",
          "tree_id": "cd90b40b9ebe966a3eccb092b019830c70996480",
          "url": "https://github.com/ComPWA/policy/commit/04f3f7eb0d47bcdb0192587f37a115730ec3b0c8"
        },
        "date": 1794238237466,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5079216540944251,
            "unit": "iter/sec",
            "range": "stddev: 0.006946283250141395",
            "extra": "mean: 663.164427199996 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60f503168d8d7ae307c19aa450d4c4ea896eb405",
          "message": "FIX: add `docstrfmt` only if there are `.py` files (#799)",
          "timestamp": "2026-11-09T17:24:53+01:00",
          "tree_id": "821813ec34b4a883ded734d2cd6ae52289535cbc",
          "url": "https://github.com/ComPWA/policy/commit/60f503168d8d7ae307c19aa450d4c4ea896eb405"
        },
        "date": 1794241525520,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3272209439811897,
            "unit": "iter/sec",
            "range": "stddev: 0.04118483927769721",
            "extra": "mean: 753.4540533999987 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec6bd24906c0ac1e17cc2b9cc483192d1bd98623",
          "message": "DX: use GitHub-style alerts in the documentation (#786)\n\n* DOC: link configuration keys to the schema documentation\n* DX: remove VS Code Live Share extension recommendation\n* DX: request reviews from the maintainers team",
          "timestamp": "2026-11-09T18:06:25+01:00",
          "tree_id": "10d0c297a4fb6c7edee538418b5d83281632eb4c",
          "url": "https://github.com/ComPWA/policy/commit/ec6bd24906c0ac1e17cc2b9cc483192d1bd98623"
        },
        "date": 1794244016914,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4409155175586552,
            "unit": "iter/sec",
            "range": "stddev: 0.012854581543769266",
            "extra": "mean: 694.0032138000021 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f99ada4c0dd1467bd29f150f0a5cb4eb7736ad5",
          "message": "FIX: support Typer 0.29 runner label options (#803)",
          "timestamp": "2026-11-09T20:42:17+01:00",
          "tree_id": "b97a34123dec71d87631d9ec7a7771b1944f8297",
          "url": "https://github.com/ComPWA/policy/commit/5f99ada4c0dd1467bd29f150f0a5cb4eb7736ad5"
        },
        "date": 1794253365688,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.4512741694209697,
            "unit": "iter/sec",
            "range": "stddev: 0.019052877551259992",
            "extra": "mean: 689.0496785999993 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92019cc2b12b4089d8506cd4f6b980b8f2123164",
          "message": "FIX: keep Codecov project threshold (#805)\n\n* DX: remove `CODEOWNERS`",
          "timestamp": "2026-11-10T18:06:01+01:00",
          "tree_id": "8e7cd0a20e4c27f06fb9341de8a4c272fb6d04ab",
          "url": "https://github.com/ComPWA/policy/commit/92019cc2b12b4089d8506cd4f6b980b8f2123164"
        },
        "date": 1794330392684,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6973271025410424,
            "unit": "iter/sec",
            "range": "stddev: 0.01706008574323894",
            "extra": "mean: 589.1616286000001 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e9b02aa23de9d6f5ea2b5923148f3e4c510ac37",
          "message": "FIX: pin autofix.ci template to existing SHA (#807)\n\n* MAINT: remove redundant future import from Sphinx config\n* MAINT: set assignees and reviewers in Renovate configuration",
          "timestamp": "2026-11-11T09:03:16+01:00",
          "tree_id": "d78b79dc38a4d6bb82dd60b5a69e3c9326f3beed",
          "url": "https://github.com/ComPWA/policy/commit/7e9b02aa23de9d6f5ea2b5923148f3e4c510ac37"
        },
        "date": 1794384227596,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.942351437431292,
            "unit": "iter/sec",
            "range": "stddev: 0.006580045832567348",
            "extra": "mean: 514.8398898000011 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6474afbac93555000c0cddbcb4d95d56288f2a1",
          "message": "FIX: override silent mode of Mend Renovate app (#809)",
          "timestamp": "2026-11-11T09:18:32+01:00",
          "tree_id": "bb467adfe91ca6de59f854a98ec3224ed9a1b5b5",
          "url": "https://github.com/ComPWA/policy/commit/f6474afbac93555000c0cddbcb4d95d56288f2a1"
        },
        "date": 1794385135474,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.302671519845314,
            "unit": "iter/sec",
            "range": "stddev: 0.014641568670395837",
            "extra": "mean: 434.2781814000013 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0bf163940327be8ef1b9ecd293745f44525e057",
          "message": "DX: combine major and minor Renovate updates (#811)\n\n* DX: prevent Renovate from rebasing automatically\n* DX: use MAINT commit type for GitHub Actions template updates",
          "timestamp": "2026-11-11T08:47:54Z",
          "tree_id": "f92bdfccae763f6f11149d20244b162bda7a6895",
          "url": "https://github.com/ComPWA/policy/commit/e0bf163940327be8ef1b9ecd293745f44525e057"
        },
        "date": 1794386896992,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9205095659454132,
            "unit": "iter/sec",
            "range": "stddev: 0.009425763325242894",
            "extra": "mean: 520.6951414000002 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "141b48278c5b1704cc922688fe9e8b70a82ebd42",
          "message": "MAINT: run CD template PyPI job on Ubuntu 26.04 (#810)\n\n* DX: show failure tracebacks in `poe test`",
          "timestamp": "2026-11-11T09:56:07+01:00",
          "tree_id": "3f332e5bf717300ae8070fb91e9e220efaf7410b",
          "url": "https://github.com/ComPWA/policy/commit/141b48278c5b1704cc922688fe9e8b70a82ebd42"
        },
        "date": 1794387394984,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6824064012470563,
            "unit": "iter/sec",
            "range": "stddev: 0.01760713066545474",
            "extra": "mean: 594.3867066000024 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f8727e640307d983090b73f117d19049dff109c",
          "message": "BEHAVIOR: drop lock workflow covered by Dependabot (#813)",
          "timestamp": "2026-11-11T10:46:06+01:00",
          "tree_id": "28b84da99db993996e40ecbbf327618bb1fbd084",
          "url": "https://github.com/ComPWA/policy/commit/4f8727e640307d983090b73f117d19049dff109c"
        },
        "date": 1794390394098,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9658018680422364,
            "unit": "iter/sec",
            "range": "stddev: 0.0073068238952466585",
            "extra": "mean: 508.6982651999975 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64ea6a75230367a6512fd410a87979a82a2b5ec8",
          "message": "BEHAVIOR: keep pre-commit.ci autofixes (#815)",
          "timestamp": "2026-11-11T11:14:26+01:00",
          "tree_id": "0cf8097beeb62279588b71a26c9e4e8b361291ee",
          "url": "https://github.com/ComPWA/policy/commit/64ea6a75230367a6512fd410a87979a82a2b5ec8"
        },
        "date": 1794392095589,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6737293683155086,
            "unit": "iter/sec",
            "range": "stddev: 0.02112606739504294",
            "extra": "mean: 597.468156399998 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a7d2bb73ef73071d23e65402c3149e8cd15b3ab",
          "message": "DX: run Renovate on the first Monday of a quarter (#816)\n\n* DX: run on `macos-26`\n* DX: switch to autofix.ci",
          "timestamp": "2026-11-11T11:47:30+01:00",
          "tree_id": "357f61b17f8f22ecfa2d5abffda56761403764a5",
          "url": "https://github.com/ComPWA/policy/commit/3a7d2bb73ef73071d23e65402c3149e8cd15b3ab"
        },
        "date": 1794394075179,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.845483531783238,
            "unit": "iter/sec",
            "range": "stddev: 0.01509615295917608",
            "extra": "mean: 541.863410199997 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9cad99003423ed7ebdba5e2617152e11c25cfe54",
          "message": "BEHAVIOR: sort CI jobs alphabetically (#818)",
          "timestamp": "2026-11-11T12:22:22+01:00",
          "tree_id": "72e2e9126f61a1a5bdf3f0ed2ad14c42811f1084",
          "url": "https://github.com/ComPWA/policy/commit/9cad99003423ed7ebdba5e2617152e11c25cfe54"
        },
        "date": 1794396172843,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5061073305906014,
            "unit": "iter/sec",
            "range": "stddev: 0.007822580127208866",
            "extra": "mean: 663.9633044000008 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f476a0870befc1a4ea266629dd39ef1e1f79cab",
          "message": "FIX: remove empty dependency groups (#820)",
          "timestamp": "2026-11-11T14:22:20+01:00",
          "tree_id": "eb0bc9d77119d99bca0caf563d69d47777dd7c71",
          "url": "https://github.com/ComPWA/policy/commit/3f476a0870befc1a4ea266629dd39ef1e1f79cab"
        },
        "date": 1794403363230,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5227319034380422,
            "unit": "iter/sec",
            "range": "stddev: 0.006085899477269781",
            "extra": "mean: 656.714420800003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82d61606ac85883380e0c9ec0604ae180e7d2529",
          "message": "ENH: upgrade Pluto notebook environments (#822)",
          "timestamp": "2026-11-12T08:36:19+01:00",
          "tree_id": "6edfd226193c050520b99afdaa70791c501bdd21",
          "url": "https://github.com/ComPWA/policy/commit/82d61606ac85883380e0c9ec0604ae180e7d2529"
        },
        "date": 1794469006423,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8858612536836286,
            "unit": "iter/sec",
            "range": "stddev: 0.01426527407996089",
            "extra": "mean: 530.2617030000022 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee3d2a940a2dcb3ce7eb7cb9f7a95f25c10c15f3",
          "message": "FIX: read and write text files as UTF-8 with LF line endings (#824)\n\n* FIX: read and write text files as UTF-8\n\n* FIX: enforce LF line endings and UTF-8 on Windows\n\n* MAINT: apply automated fixes\n\n* FIX: write POSIX path to VS Code pinned workflows\n\n---------\n\nCo-authored-by: autofix-ci[bot] <114827586+autofix-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-15T16:42:20+01:00",
          "tree_id": "4599aa640309de45db8c9593b6e15c94f1c8035b",
          "url": "https://github.com/ComPWA/policy/commit/ee3d2a940a2dcb3ce7eb7cb9f7a95f25c10c15f3"
        },
        "date": 1794757370868,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8346504189007862,
            "unit": "iter/sec",
            "range": "stddev: 0.01692176988591248",
            "extra": "mean: 545.0629666000026 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4dadb9fbcb652d7106583aec4c0121a499d04f3e",
          "message": "FIX: run the test suite on Windows (#826)\n\n* DX: enable the Windows CI job\n* FEAT: add option to enable a Windows test job",
          "timestamp": "2026-11-15T18:38:17+01:00",
          "tree_id": "c51df52a542377e6b27fc07373218918bbbd9ade",
          "url": "https://github.com/ComPWA/policy/commit/4dadb9fbcb652d7106583aec4c0121a499d04f3e"
        },
        "date": 1794764324293,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.955533177233464,
            "unit": "iter/sec",
            "range": "stddev: 0.0049797870969283484",
            "extra": "mean: 511.36948820000185 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f73c3d2080049a3ec3b60143dc22e09af0a450e",
          "message": "DX: avoid a compiler for PyYAML source builds (#829)",
          "timestamp": "2026-11-15T20:09:33+01:00",
          "tree_id": "50c1b58837d9c5dbcc1d4cd61b7d88b3e9ee79a5",
          "url": "https://github.com/ComPWA/policy/commit/0f73c3d2080049a3ec3b60143dc22e09af0a450e"
        },
        "date": 1794769793728,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.377183484452889,
            "unit": "iter/sec",
            "range": "stddev: 0.004678783351807546",
            "extra": "mean: 420.66588740000054 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a924f63958f353a36e15bafe1beee74974ce735",
          "message": "ENH: upgrade tracked uv script locks (#831)",
          "timestamp": "2026-11-19T10:29:45+01:00",
          "tree_id": "08ef627e8ffde0a5148c4506fc153c85f55b896a",
          "url": "https://github.com/ComPWA/policy/commit/1a924f63958f353a36e15bafe1beee74974ce735"
        },
        "date": 1795080613278,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5153299980657438,
            "unit": "iter/sec",
            "range": "stddev: 0.008899590827976984",
            "extra": "mean: 659.9222619999991 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07733ff9ecec945cef2e56205f110b089b841f3c",
          "message": "DX: drop PyYAML source-build workaround (#832)",
          "timestamp": "2026-11-22T07:37:26+01:00",
          "tree_id": "a2514857ed9b840cf1e8d51f00675117d557306c",
          "url": "https://github.com/ComPWA/policy/commit/07733ff9ecec945cef2e56205f110b089b841f3c"
        },
        "date": 1795329471514,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8908299841931595,
            "unit": "iter/sec",
            "range": "stddev: 0.008985661218632687",
            "extra": "mean: 528.8682792000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "283fae57e821028d9ea3d4324c0344b33d0a29bb",
          "message": "FEAT: add option to upload docs to Read the Docs (#836)",
          "timestamp": "2026-11-24T20:05:58+01:00",
          "tree_id": "8d5743031dff55354f6e4cc2fc7def732fa70adb",
          "url": "https://github.com/ComPWA/policy/commit/283fae57e821028d9ea3d4324c0344b33d0a29bb"
        },
        "date": 1795547187692,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6674190444901729,
            "unit": "iter/sec",
            "range": "stddev: 0.010700304034456503",
            "extra": "mean: 599.7292662000021 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ccba12d8852ea5afd9cfb4a88150d888527ef64",
          "message": "FIX: add nested lock directories to Dependabot (#838)",
          "timestamp": "2026-12-03T10:40:02+01:00",
          "tree_id": "32f2fd999b21803a510382f60c9979722282eae1",
          "url": "https://github.com/ComPWA/policy/commit/6ccba12d8852ea5afd9cfb4a88150d888527ef64"
        },
        "date": 1796290837995,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.3608643163033716,
            "unit": "iter/sec",
            "range": "stddev: 0.018622885751115696",
            "extra": "mean: 734.8271154000003 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b16c2bf384c6003684a0c8aca3a514c794eeb8fd",
          "message": "FIX: drop --locked from runner label workflow (#840)",
          "timestamp": "2026-12-04T08:08:00+01:00",
          "tree_id": "9ce467564c9e8ca7ebdcae4cc44e103b8486b3ea",
          "url": "https://github.com/ComPWA/policy/commit/b16c2bf384c6003684a0c8aca3a514c794eeb8fd"
        },
        "date": 1796368107153,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6966356139933527,
            "unit": "iter/sec",
            "range": "stddev: 0.012695798899432299",
            "extra": "mean: 589.4017499999961 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f998120d8f384b36b96848e759490c640cb32e8",
          "message": "MAINT: update GitHub runner labels (#841)",
          "timestamp": "2026-12-04T09:58:16+01:00",
          "tree_id": "7ca2665b67920bb4dc85466eb7be1f4bac172a38",
          "url": "https://github.com/ComPWA/policy/commit/6f998120d8f384b36b96848e759490c640cb32e8"
        },
        "date": 1796374722517,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.7875594160349684,
            "unit": "iter/sec",
            "range": "stddev: 0.020325639812934265",
            "extra": "mean: 559.4219644000005 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ff40b6d448677cec31794b1db92d8dd2e6afc56",
          "message": "ENH: recommend GitHub Actions extension also with `--no-github-actions` (#843)",
          "timestamp": "2026-12-08T22:28:49+01:00",
          "tree_id": "6cfe060f2edd3bc87dc23ccb759ca53e30dea20f",
          "url": "https://github.com/ComPWA/policy/commit/1ff40b6d448677cec31794b1db92d8dd2e6afc56"
        },
        "date": 1796765353421,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.544320432160833,
            "unit": "iter/sec",
            "range": "stddev: 0.008259214238666398",
            "extra": "mean: 647.5340086000074 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9609f2487fdc091fcbf33d455acca0b02b8fd69f",
          "message": "DX: show only CI status of main in README badge (#846)",
          "timestamp": "2026-12-09T20:21:00+01:00",
          "tree_id": "6a11c06155ff3b350b08513a290949c27e8754aa",
          "url": "https://github.com/ComPWA/policy/commit/9609f2487fdc091fcbf33d455acca0b02b8fd69f"
        },
        "date": 1796844098902,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.1866202629461293,
            "unit": "iter/sec",
            "range": "stddev: 0.004289566687540056",
            "extra": "mean: 457.32677820000447 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf679760a67185ab6203780f7fe0dca09f88a1c2",
          "message": "DX: remove Prettier, cSpell, pre-commit.ci badges (#847)\n\n* BREAK: rename badge_pattern to pattern in README badge helpers",
          "timestamp": "2026-12-09T20:49:31+01:00",
          "tree_id": "3a8d6898a20760db5d89791e6a493f35654a37c8",
          "url": "https://github.com/ComPWA/policy/commit/bf679760a67185ab6203780f7fe0dca09f88a1c2"
        },
        "date": 1796845799572,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.479981594025387,
            "unit": "iter/sec",
            "range": "stddev: 0.007384121204649481",
            "extra": "mean: 675.6840788000005 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fb19e130315dcd4ea3e4396397698e84f9ea6c1",
          "message": "BEHAVIOR: group README header badges (#850)\n\n* BEHAVIOR: group README header badges\n\n* ENH: insert new README badges into the header badge group",
          "timestamp": "2026-12-09T21:45:39+01:00",
          "tree_id": "725738dd1b2b2d73a9ee109c27d7ee139518a066",
          "url": "https://github.com/ComPWA/policy/commit/1fb19e130315dcd4ea3e4396397698e84f9ea6c1"
        },
        "date": 1796849169329,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.6837814242262394,
            "unit": "iter/sec",
            "range": "stddev: 0.014169716308550788",
            "extra": "mean: 593.9013138000007 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a01c8c7d93f71fd0a73938f807303d73c17170e0",
          "message": "BEHAVIOR: type-check PEP 723 scripts with uv (#852)\n\n* ENH: require ty>=1.0.0 for script type-checking",
          "timestamp": "2026-12-10T11:31:09+01:00",
          "tree_id": "b82e2897fa7ed435e585f30b771d0e9b55233a98",
          "url": "https://github.com/ComPWA/policy/commit/a01c8c7d93f71fd0a73938f807303d73c17170e0"
        },
        "date": 1796898706534,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.129358236021746,
            "unit": "iter/sec",
            "range": "stddev: 0.004051223865068981",
            "extra": "mean: 469.62506500000103 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87244ae16acc8922cca05760092724813aa4728f",
          "message": "FIX: migrate renamed Ruff rules in ignore lists (#855)\n\n* BEHAVIOR: require Ruff 0.17.7 or newer",
          "timestamp": "2026-12-16T13:36:57Z",
          "tree_id": "45defad3a08b4ee5c998b549ad69be35966c9fe0",
          "url": "https://github.com/ComPWA/policy/commit/87244ae16acc8922cca05760092724813aa4728f"
        },
        "date": 1797428241441,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 2.129654601367917,
            "unit": "iter/sec",
            "range": "stddev: 0.009672955342324232",
            "extra": "mean: 469.55971139999946 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8418b307ab13a631667bf87c60b2a201c0d767e6",
          "message": "ENH: keep glob patterns in Dependabot directories (#857)",
          "timestamp": "2026-12-18T14:12:45+01:00",
          "tree_id": "da0137814ff73f3539d97eb5f0f7c8b9f4263aea",
          "url": "https://github.com/ComPWA/policy/commit/8418b307ab13a631667bf87c60b2a201c0d767e6"
        },
        "date": 1797599596127,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8503672775135458,
            "unit": "iter/sec",
            "range": "stddev: 0.008610505485037766",
            "extra": "mean: 540.433249199998 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84577985e380bda15030ab6ea2b26a6a82e5ac1d",
          "message": "BEHAVIOR: remove Rewrap extension settings (#858)",
          "timestamp": "2026-12-18T13:26:48Z",
          "tree_id": "f959f40e707fce4160b6364d58ce106998a9066c",
          "url": "https://github.com/ComPWA/policy/commit/84577985e380bda15030ab6ea2b26a6a82e5ac1d"
        },
        "date": 1797600440578,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.5219964390866034,
            "unit": "iter/sec",
            "range": "stddev: 0.0457270526006193",
            "extra": "mean: 657.031760599999 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b32ca2c6b4a1d354fcc9bb4acd65ed7d5a192632",
          "message": "FIX: use namespaced Release Drafter change variables (#860)\n\n* MAINT: move Release Drafter category labels under `when`",
          "timestamp": "2026-12-18T16:04:22+01:00",
          "tree_id": "b0d748849866efc353b8db06456746bac35dfbab",
          "url": "https://github.com/ComPWA/policy/commit/b32ca2c6b4a1d354fcc9bb4acd65ed7d5a192632"
        },
        "date": 1797606292451,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.9363647712740821,
            "unit": "iter/sec",
            "range": "stddev: 0.0050201383141860794",
            "extra": "mean: 516.4316221999968 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b4e530c5d18f258c76965bc3e369548a760ef84",
          "message": "MAINT: upgrade lock files and GitHub Actions (#861)",
          "timestamp": "2026-12-21T12:25:29+01:00",
          "tree_id": "d36f6a66944d01e8047857248a637da17b830cc0",
          "url": "https://github.com/ComPWA/policy/commit/0b4e530c5d18f258c76965bc3e369548a760ef84"
        },
        "date": 1797852359472,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.8079849461329933,
            "unit": "iter/sec",
            "range": "stddev: 0.021738581396020206",
            "extra": "mean: 553.1019504000014 msec\nrounds: 5"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29308176+redeboer@users.noreply.github.com",
            "name": "Remco de Boer",
            "username": "redeboer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5533a017070b6f5b83ff341c01f314cd89f9ab0",
          "message": "FIX: skip Git-ignored directories in Ruff config (#863)",
          "timestamp": "2026-12-22T15:42:24+01:00",
          "tree_id": "274d96bb8c369f589b522541b4188632c0ebd646",
          "url": "https://github.com/ComPWA/policy/commit/c5533a017070b6f5b83ff341c01f314cd89f9ab0"
        },
        "date": 1797950575232,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_check_dev_files.py::test_check_dev_files",
            "value": 1.493312499975343,
            "unit": "iter/sec",
            "range": "stddev: 0.018237603315315133",
            "extra": "mean: 669.6521993999994 msec\nrounds: 5"
          }
        ]
      }
    ]
  }
}